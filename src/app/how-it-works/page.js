"use client";
import React from "react";
import { useRouter } from "next/navigation";

const STEPS = [
  {
    title: "1. Confidential Conversation",
    description:
      "Start a private session with Adira. Your questions about personal safety, legal rights, or emergency steps stay confidential.",
  },
  {
    title: "2. AI-Powered Guidance",
    description:
      "Adira uses retrieval-augmented generation (RAG) backed by verified women's safety and legal resources to give clear, actionable answers.",
  },
  {
    title: "3. Instant Emergency Resources",
    description:
      "Access verified helpline numbers and immediate safety protocols whenever you need them.",
  },
];

export default function HowItWorksPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => router.push("/")}
          className="text-2xl font-bold tracking-tight hover:opacity-80 transition"
        >
          Adira <span className="text-xs text-neutral-500 font-normal">1.0</span>
        </button>
        <div className="flex items-center gap-4 text-sm text-neutral-400">
          <button onClick={() => router.push("/adira")} className="hover:text-white transition">
            Try Adira ↗
          </button>
          <button onClick={() => router.push("/faqs")} className="hover:text-white transition">
            FAQs ↗
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16 flex-1">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">How Adira Works</h1>
        <p className="text-neutral-400 mb-12">
          Built as an independent AI safety assistant to provide fast, reliable, and confidential support.
        </p>

        <div className="grid gap-6">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-6"
            >
              <h2 className="text-xl font-semibold mb-2">{step.title}</h2>
              <p className="text-neutral-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <button
            onClick={() => router.push("/adira")}
            className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition"
          >
            Try Adira Now ↗
          </button>
        </div>
      </main>
    </div>
  );
}
