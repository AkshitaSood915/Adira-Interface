"use client";
import React from "react";
import { useRouter } from "next/navigation";

const FAQS = [
  "Adira is an AI-powered women's safety application designed to provide confidential assistance, legal awareness, and support in various situations.",
  "Adira uses retrieval-augmented generation (RAG) and Gemini AI to provide accurate, real-time guidance, emergency helpline numbers, and safety resources.",
  "Yes, your conversations with Adira are private and confidential. You can ask questions without sharing personal identifying details.",
  "Adira provides quick access to verified emergency helplines (such as 112 and 1091 in India) and step-by-step safety protocols when you need them.",
  "Click 'Try Adira' in the navigation bar to start chatting with Adira immediately—no complex setup required.",
  "You can reach out for support or feedback anytime by emailing adira@gmail.com.",
];

export default function FaqsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center px-4 py-8">
      <nav className="mb-10 px-6 py-2.5 rounded-full border border-neutral-800 bg-neutral-950/80 backdrop-blur flex items-center gap-6 text-sm text-neutral-300">
        <button onClick={() => router.push("/")} className="hover:text-white transition">
          Home
        </button>
        <button onClick={() => router.push("/adira")} className="hover:text-white transition">
          Try Adira
        </button>
        <button onClick={() => router.push("/how-it-works")} className="hover:text-white transition">
          How It Works
        </button>
        <span className="px-3 py-1 rounded-full border border-neutral-700 text-white">
          F&amp;Q
        </span>
      </nav>

      <h1
        className="text-5xl md:text-8xl font-bold text-center mb-6"
        style={{
          background: "linear-gradient(to bottom, #9ca3af, #111111)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        Common F&amp;Qs
      </h1>

      <div className="w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-neutral-500 to-transparent mb-12" />

      <div className="w-full max-w-3xl space-y-6 pb-16">
        {FAQS.map((answer, idx) => (
          <div
            key={idx}
            className="w-full rounded-lg bg-neutral-100 text-neutral-900 px-8 py-5 text-center text-sm md:text-base shadow-sm"
          >
            {answer}
          </div>
        ))}
      </div>
    </div>
  );
}
