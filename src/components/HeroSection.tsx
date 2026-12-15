"use client";

import React from "react";
import Image from "next/image";
import { Download, Gift, Crown, ArrowDown, ShieldCheck } from "lucide-react";
import type { PublicSiteSettings } from "@/lib/site-data";

interface HeroSectionProps {
  settings: PublicSiteSettings;
}

const PARTICLES = [
  { top: "16%", left: "8%", size: "h-1.5 w-1.5", delay: "0s", color: "bg-[#e6c687]" },
  { top: "28%", left: "22%", size: "h-1 w-1", delay: "1.4s", color: "bg-[#a855f7]" },
  { top: "64%", left: "14%", size: "h-1.5 w-1.5", delay: "2.3s", color: "bg-[#a855f7]" },
  { top: "20%", right: "12%", size: "h-1.5 w-1.5", delay: "0.7s", color: "bg-[#e6c687]" },
  { top: "52%", right: "8%", size: "h-1 w-1", delay: "1.9s", color: "bg-[#c084fc]" },
  { top: "74%", right: "26%", size: "h-1.5 w-1.5", delay: "3.1s", color: "bg-[#e6c687]" },
];

export function HeroSection({ settings }: HeroSectionProps) {
  const headlineLines = settings.heroHeadline
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050507] pt-10 pb-20 sm:pt-14 sm:pb-28 lg:min-h-[calc(100vh-4rem)] lg:py-20 flex items-center"
    >
      {/* Subtle architectural radial glow — zero heavy blur filters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 72% 44%, rgba(124,58,237,0.22) 0%, rgba(13,9,25,0.45) 45%, rgba(5,5,7,0) 78%), radial-gradient(ellipse 45% 40% at 15% 22%, rgba(230,198,135,0.08) 0%, rgba(5,5,7,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 academy-grid-bg opacity-45"
      />

      {/* Lightweight CSS drifting ambient particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`animate-float-ember absolute rounded-full ${p.size} ${p.color}`}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e6c687]/35 bg-[#120b24]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3dfb1] shadow-[0_0_24px_-8px_rgba(230,198,135,0.4)]">
              <Crown className="h-3.5 w-3.5 text-[#e6c687]" />
              <span>Official Android Learning Academy</span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.25rem,5.2vw,4.35rem)] font-semibold leading-[1.08] tracking-[0.04em]">
              {headlineLines.map((line, i) => (
                <span
                  key={i}
                  className={`block ${
                    i === headlineLines.length - 1
                      ? "gold-text-gradient"
                      : "violet-text-gradient"
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#c6bddc] sm:text-lg">
              {settings.heroSubtext}
            </p>

            {/* Primary Conversion Buttons */}
            <div className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <a
                href={settings.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#f5e1b5]" />
                Download App
              </a>

              <a
                href="#offer"
                className="btn-gold-ghost inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] sm:w-auto"
              >
                <Gift className="h-4 w-4 text-[#e6c687]" />
                Claim Free Course
              </a>
            </div>

            {/* Honest subtle helper note */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#9c92b6] lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#a855f7]" />
                Official MediaFire APK Mirror
              </span>
              <a
                href="#download"
                className="inline-flex items-center gap-1 text-[#d7c69c] transition-colors hover:text-[#e6c687] underline underline-offset-4"
              >
                Installation Guide
                <ArrowDown className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Anime Shadow Hunter Portrait */}
          <div className="order-1 relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:order-2 lg:col-span-5 lg:max-w-[460px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(168,85,247,0.32) 0%, rgba(124,58,237,0.12) 45%, transparent 74%)",
              }}
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="/images/shadow-hunter-hero.png"
                alt="CARDEXIO Shadow Hunter mentor portrait in royal obsidian coat with violet aura"
                fill
                priority
                sizes="(max-width: 768px) 340px, 460px"
                className="hero-portrait-mask object-cover object-top"
              />
              {/* Bottom seamless fade into #050507 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050507] via-[#050507]/70 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
