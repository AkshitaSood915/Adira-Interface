"use client";
import React from "react";

export default function ContactUs() {
  return (
    <section className="w-full bg-black text-white py-16 px-6 flex flex-col items-center text-center">
      <h2
        className="text-5xl md:text-7xl font-bold mb-10"
        style={{
          background: "linear-gradient(to bottom, #8c8c8c, #1a1a1a)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        Contact Us
      </h2>

      <div className="flex flex-wrap justify-center gap-8 mb-10">
        <div className="flex flex-col items-center">
          <img
            src="/akshita.jpg"
            alt="Akshita Sood"
            className="w-24 h-24 rounded-full border-2 border-neutral-600 object-cover mb-2 bg-neutral-900"
          />
          <p className="text-sm font-medium text-white">Akshita Sood</p>
          <p className="text-xs text-neutral-400">Applied AI Engineer</p>
        </div>

        <div className="flex flex-col items-center">
          <img
            src="/anay.jpg"
            alt="Anay Verma"
            className="w-24 h-24 rounded-full border-2 border-neutral-600 object-cover object-top mb-2 bg-neutral-900"
          />
          <p className="text-sm font-medium text-white">Anay Verma</p>
          <p className="text-xs text-neutral-400">Backend Developer</p>
        </div>
      </div>

      <p className="max-w-2xl text-neutral-300 text-sm md:text-base leading-relaxed mb-6">
        We&apos;re thrilled to introduce Adira, our advanced AI chatbot dedicated to women&apos;s
        safety. With Adira, we&apos;ve crafted a trustworthy companion that&apos;s always ready
        to lend a helping hand. Whether you need expert advice, emergency support, or simply
        a friendly ear, Adira is here for you.
      </p>

      <p className="text-neutral-200 text-sm md:text-base mb-4">
        Stay empowered and secure with Adira!
      </p>

      <p className="text-neutral-300 text-sm md:text-base mb-6 leading-relaxed">
        Warm regards,<br />
        Team ADIRA ❤️
      </p>

      <p className="text-sm text-neutral-400 mb-4">
        Contact us at:{" "}
        <a href="mailto:adira@gmail.com" className="text-blue-500 hover:underline">
          adira@gmail.com
        </a>
      </p>

      <p className="text-xs text-neutral-600">© 2026 Adira. All rights reserved.</p>
    </section>
  );
}
