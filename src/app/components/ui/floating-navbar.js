"use client";
import React from "react";

export function FloatingNav({ navItems = [], className = "" }) {
  return (
    <nav className={`flex items-center gap-4 ${className}`}>
      {navItems.map((item, idx) => (
        <a
          key={item.link || idx}
          href={item.link || "#"}
          className="text-sm text-neutral-300 hover:text-white transition"
        >
          {item.name}
        </a>
      ))}
    </nav>
  );
}
