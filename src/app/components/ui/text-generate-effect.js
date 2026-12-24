"use client";
import React, { useEffect, useState } from "react";

export function TextGenerateEffect({ words = "", className = "" }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const wordList = words ? words.split(" ") : [];

  useEffect(() => {
    setVisibleCount(0);
    if (!wordList.length) return;

    const timer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= wordList.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 180);

    return () => clearInterval(timer);
  }, [words]);

  return (
    <div className={`text-2xl md:text-3xl font-bold text-white ${className}`}>
      {wordList.map((word, idx) => (
        <span
          key={`${words}-${idx}`}
          className="inline-block mr-1.5 transition-opacity duration-300"
          style={{ opacity: idx < visibleCount ? 1 : 0 }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}
