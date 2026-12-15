"use client";

import React from "react";

interface BrandMarkProps {
  name?: string;
  compact?: boolean;
}

export function BrandMark({ name = "CARDEXIO", compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6c687]/40 bg-gradient-to-br from-[#1f103d] via-[#0c0816] to-[#050507] shadow-[0_0_20px_-6px_rgba(168,85,247,0.75)]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="animate-pulse-crown text-[#e6c687]"
        >
          <path
            d="M3 18L4.8 7.5L9.5 11.8L12 5L14.5 11.8L19.2 7.5L21 18H3Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
            fill="rgba(230,198,135,0.16)"
          />
          <path
            d="M5 20.5H19"
            stroke="#a855f7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="4.2" r="1.2" fill="#e6c687" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-lg font-semibold tracking-[0.22em] text-[#f5f3ff]">
          {name}
        </span>
      )}
    </span>
  );
}
