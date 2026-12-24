"use client";
import React from "react";

const METEORS = [
  { top: "5%", left: "15%", delay: "0s", duration: "1.6s" },
  { top: "10%", left: "48%", delay: "0.5s", duration: "1.9s" },
  { top: "8%", left: "78%", delay: "0.2s", duration: "1.7s" },
  { top: "24%", left: "25%", delay: "0.9s", duration: "2.0s" },
  { top: "32%", left: "65%", delay: "0.4s", duration: "1.8s" },
  { top: "45%", left: "85%", delay: "1.1s", duration: "1.7s" },
  { top: "56%", left: "18%", delay: "0.1s", duration: "2.1s" },
];

export function BackgroundBeams({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden z-0 ${className}`}
    >
      <style>{`
        @keyframes adira-meteor {
          0% {
            transform: rotate(215deg) translateX(0);
            opacity: 0.9;
          }
          70% {
            opacity: 0.7;
          }
          100% {
            transform: rotate(215deg) translateX(-800px);
            opacity: 0;
          }
        }
      `}</style>
      {METEORS.map((m, i) => (
        <span
          key={i}
          style={{
            top: m.top,
            left: m.left,
            animation: `adira-meteor ${m.duration} linear ${m.delay} infinite`,
          }}
          className="absolute h-[1.5px] w-[1.5px] rounded-full bg-indigo-400/80 shadow-[0_0_4px_#818cf8] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[120px] before:h-[1px] before:bg-gradient-to-r before:from-indigo-400/70 before:to-transparent"
        />
      ))}
    </div>
  );
}
