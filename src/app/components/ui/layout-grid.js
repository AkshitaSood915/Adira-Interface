"use client";
import React from "react";

export function LayoutGrid({ cards = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto p-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className={`rounded-xl overflow-hidden bg-neutral-900 p-4 ${card.className || ""}`}
        >
          {card.content}
        </div>
      ))}
    </div>
  );
}
