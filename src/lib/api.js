import { getAuth } from "firebase/auth";
import app from "../../config";

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/+$/, "");

async function getAuthHeaders() {
  const headers = {
    "Content-Type": "application/json",
  };

  try {
    const auth = getAuth(app);
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Proceed without auth header if Firebase Auth is not initialized or user is signed out
  }

  return headers;
}

async function apiRequest(path, options = {}) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.error?.message || data?.message || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

export async function sendChatMessage({ query, conversationId, createConversation } = {}) {
  return apiRequest("/api/chat", {
    method: "POST",
    body: JSON.stringify({
      query,
      ...(conversationId ? { conversationId } : {}),
      ...(typeof createConversation === "boolean" ? { createConversation } : {}),
    }),
  });
}

export async function streamChatMessage({
  query,
  conversationId,
  createConversation,
  onChunk,
  onDone,
} = {}) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_BASE_URL}/api/chat/stream`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      query,
      ...(conversationId ? { conversationId } : {}),
      ...(typeof createConversation === "boolean" ? { createConversation } : {}),
    }),
  });

  if (!response.ok || !response.body) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error?.message || data?.message || `Request failed (${response.status})`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let currentEvent = "message";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("event:")) {
        currentEvent = line.slice(6).trim();
      } else if (line.startsWith("data:")) {
        const payloadStr = line.slice(5).trim();
        let payload = {};
        try {
          payload = JSON.parse(payloadStr);
        } catch {
          payload = { text: payloadStr };
        }

        if (currentEvent === "error") {
          throw new Error(payload.message || "Streaming error");
        } else if (currentEvent === "done") {
          onDone?.(payload);
        } else {
          const text = payload.text || payload.chunk || payload.delta || "";
          if (text) onChunk?.(text);
        }
      }
    }
  }
}

export async function getEmergencyResources() {
  return apiRequest("/api/chat/resources/emergency", { method: "GET" });
}

export async function getConversations() {
  return apiRequest("/api/conversations", { method: "GET" });
}

export async function getConversation(conversationId) {
  return apiRequest(`/api/conversations/${encodeURIComponent(conversationId)}`, {
    method: "GET",
  });
}

export async function deleteConversation(conversationId) {
  return apiRequest(`/api/conversations/${encodeURIComponent(conversationId)}`, {
    method: "DELETE",
  });
}

export async function checkBackendHealth() {
  return apiRequest("/health", { method: "GET" });
}

export { API_BASE_URL };
