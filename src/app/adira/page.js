"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import app from "../../../config";
import {
  streamChatMessage,
  getEmergencyResources,
  getConversations,
  getConversation,
} from "@/lib/api";

const QUICK_PROMPTS = [
  "Women's helpline numbers in India",
  "Workplace harassment legal rights",
  "Domestic violence emergency steps",
  "Cyber safety & online stalking help",
];

const WELCOME_MESSAGE = {
  role: "assistant",
  content: "Hi, welcome to Adira — our own women ki baatchit. How can I help you today?",
};

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 underline hover:text-blue-300"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

function FormattedMessage({ content }) {
  const lines = (content || "").split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="text-sm font-semibold text-white pt-1">
              {renderInline(trimmed.slice(4))}
            </h3>
          );
        }
        if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
          return (
            <div key={idx} className="flex gap-2 pl-1">
              <span className="text-neutral-400">•</span>
              <span>{renderInline(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

export default function AdiraChatPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [emergencyResources, setEmergencyResources] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    getEmergencyResources()
      .then((res) => {
        const list = res?.data?.resources || res?.resources || [];
        if (Array.isArray(list)) setEmergencyResources(list);
      })
      .catch(() => {});

    const auth = getAuth(app);
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
      if (currentUser) {
        getConversations()
          .then((res) => {
            const list = res?.data?.conversations || res?.conversations || [];
            if (Array.isArray(list)) setConversations(list);
          })
          .catch(() => {});
      }
    });
    return () => unsub();
  }, []);

  async function loadConversation(id) {
    try {
      const res = await getConversation(id);
      const msgs = res?.data?.messages || res?.messages || [];
      if (Array.isArray(msgs) && msgs.length > 0) {
        setConversationId(id);
        setMessages(
          msgs.map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content || m.text || "",
          }))
        );
      }
    } catch {}
  }

  async function sendQuery(text) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      { role: "assistant", content: "" },
    ]);
    setInput("");
    setLoading(true);

    try {
      await streamChatMessage({
        query: trimmed,
        conversationId: conversationId || undefined,
        createConversation: !conversationId,
        onChunk: (chunk) => {
          setMessages((prev) => {
            const updated = [...prev];
            const last = updated[updated.length - 1];
            if (last?.role === "assistant") {
              updated[updated.length - 1] = { ...last, content: last.content + chunk };
            }
            return updated;
          });
        },
        onDone: (payload) => {
          if (payload?.conversationId) {
            setConversationId(payload.conversationId);
          }
          if (payload?.message) {
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last?.role === "assistant" && !last.content) {
                updated[updated.length - 1] = { ...last, content: payload.message };
              }
              return updated;
            });
          }
        },
      });
    } catch (err) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: `Unable to reach Adira backend (${err.message}). Make sure Adira-Backend is running on port 5000.`,
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }

  function handleSend(e) {
    e.preventDefault();
    sendQuery(input);
  }

  function handleVoiceInput() {
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  }

  function handleClearChat() {
    setConversationId(null);
    setMessages([WELCOME_MESSAGE]);
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => router.push("/")}
          className="text-2xl font-bold tracking-tight hover:opacity-80 transition"
        >
          Adira <span className="text-xs text-neutral-500 font-normal">1.0</span>
        </button>
        <div className="flex items-center gap-3 text-xs md:text-sm">
          <button
            onClick={() => router.push("/how-it-works")}
            className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white transition"
          >
            How It Works
          </button>
          <button
            onClick={() => router.push("/faqs")}
            className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white transition"
          >
            F&amp;Q
          </button>
          {user && (
            <div className="flex items-center gap-2 pl-2 border-l border-neutral-800">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User"}
                  className="w-7 h-7 rounded-full border border-neutral-700 object-cover"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-xs font-semibold">
                  {(user.displayName || user.email || "U")[0].toUpperCase()}
                </div>
              )}
              <span className="hidden sm:inline text-xs text-neutral-200 max-w-[120px] truncate">
                {user.displayName || user.email}
              </span>
              <button
                onClick={() => signOut(getAuth(app))}
                className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 hover:text-white transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {conversations.length > 0 && (
          <aside className="hidden md:flex flex-col w-60 border-r border-neutral-800 p-4 space-y-3">
            <button
              onClick={handleClearChat}
              className="w-full py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-700 text-xs font-medium text-white hover:bg-neutral-800 transition"
            >
              + New Chat
            </button>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 pt-2">
              Recent Chats
            </div>
            <div className="space-y-1.5 overflow-y-auto">
              {conversations.slice(0, 10).map((c) => (
                <button
                  key={c.id}
                  onClick={() => loadConversation(c.id)}
                  className={`w-full text-left truncate px-3 py-2 rounded-lg text-xs transition ${
                    c.id === conversationId
                      ? "bg-neutral-800 text-white"
                      : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  {c.title || "Conversation"}
                </button>
              ))}
            </div>
          </aside>
        )}

        <main className="flex-1 flex flex-col p-4 md:p-6">
          <div className="flex-1 overflow-y-auto space-y-4 pb-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-neutral-900 border border-neutral-800 text-neutral-200"
                  }`}
                >
                  {msg.role === "user" ? (
                    msg.content
                  ) : msg.content ? (
                    <FormattedMessage content={msg.content} />
                  ) : (
                    <span className="text-neutral-400">Thinking...</span>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuery(prompt)}
                    className="text-xs px-3.5 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSend} className="pt-3 border-t border-neutral-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Please Enter Your Query ..."
              className="flex-1 bg-white text-black placeholder-neutral-500 rounded-lg px-4 py-3 text-sm focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              title="Send"
              className="px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-medium transition"
            >
              ➤
            </button>
            <button
              type="button"
              onClick={handleVoiceInput}
              title="Voice Input"
              className={`px-3.5 py-3 rounded-lg border text-sm transition ${
                listening
                  ? "bg-red-600 border-red-500 text-white"
                  : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white"
              }`}
            >
              🎤
            </button>
            <button
              type="button"
              onClick={handleClearChat}
              title="Clear Chat"
              className="px-3.5 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white text-sm transition"
            >
              🗑
            </button>
          </form>
        </main>

        {emergencyResources.length > 0 && (
          <aside className="hidden lg:block w-72 border-l border-neutral-800 p-5 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Emergency Helplines
            </h2>
            <div className="space-y-2">
              {emergencyResources.slice(0, 6).map((item, idx) => (
                <a
                  key={idx}
                  href={item.number ? `tel:${item.number}` : "#"}
                  className="block rounded-xl bg-neutral-900 border border-neutral-800 hover:border-pink-500/50 p-3 text-xs transition"
                >
                  <div className="font-medium text-white">{item.name || item.title}</div>
                  {item.number && <div className="text-pink-400 mt-1">📞 {item.number}</div>}
                </a>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
