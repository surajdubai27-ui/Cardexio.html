"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Gift,
  Copy,
  Check,
  Download,
  ShieldAlert,
  Clock,
  Eye,
  EyeOff,
  AlertTriangle,
} from "lucide-react";
import type { PublicOffer, PublicSiteSettings } from "@/lib/site-data";

interface OfferSectionProps {
  offer: PublicOffer | null;
  settings: PublicSiteSettings;
}

const REDEMPTION_STEPS = [
  "Download CARDEXIO.",
  "Open the app.",
  "Sign in.",
  "Open Redeem Code.",
  "Enter the provided code.",
  "Submit the code.",
  "If valid, the eligible course will unlock according to the app's actual redemption rules.",
];

export function OfferSection({ offer, settings }: OfferSectionProps) {
  const [revealed, setRevealed] = useState(true);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const codeValue = offer?.redeemCode || "[YOUR_REDEEM_CODE]";
  const isPlaceholder =
    !offer ||
    offer.status === "placeholder" ||
    codeValue === "[YOUR_REDEEM_CODE]";
  const isUnavailable =
    offer?.status === "paused" || offer?.status === "expired";

  async function handleCopy() {
    setCopyError(false);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(codeValue);
      } else {
        const ta = document.createElement("textarea");
        ta.value = codeValue;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopyError(true);
      setTimeout(() => setCopyError(false), 3000);
    }
  }

  const statusMeta = (() => {
    if (!offer || isPlaceholder) {
      return {
        label: "Code Placeholder — Pending Setup",
        className:
          "border-[#e6c687]/40 bg-[#e6c687]/10 text-[#f3dfb1]",
      };
    }
    if (offer.status === "expired") {
      return {
        label: "Offer Expired",
        className: "border-rose-400/40 bg-rose-500/15 text-rose-200",
      };
    }
    if (offer.status === "paused") {
      return {
        label: "Temporarily Paused",
        className: "border-amber-400/40 bg-amber-500/15 text-amber-200",
      };
    }
    return {
      label: "Active Public Offer",
      className: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
    };
  })();

  const formattedExpiry = offer?.expiryDate
    ? new Date(offer.expiryDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <section
      id="offer"
      className="relative scroll-mt-20 overflow-hidden bg-[#050507] py-20 sm:py-28"
    >
      {/* Subtle focused vault aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(124,58,237,0.2) 0%, rgba(230,198,135,0.06) 40%, rgba(5,5,7,0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-gold relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          {/* Top Accent hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e6c687]/75 to-transparent"
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Gift Box Visual */}
            <div className="flex flex-col items-center lg:col-span-5">
              <span
                className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${statusMeta.className}`}
              >
                <Gift className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>

              <div className="animate-gift-hover relative h-60 w-60 sm:h-72 sm:w-72">
                <Image
                  src="/images/vip-gift-box.png"
                  alt="CARDEXIO exclusive matte black and champagne gold gift box glowing with royal violet light"
                  fill
                  sizes="(max-width: 640px) 240px, 288px"
                  className="hero-portrait-mask object-contain"
                />
              </div>

              {offer?.eligibleCourseLabel && (
                <p className="mt-3 max-w-xs text-center text-xs text-[#c6bddc]">
                  <span className="font-semibold text-[#e6c687]">Eligibility:</span>{" "}
                  {offer.eligibleCourseLabel}
                </p>
              )}
              {formattedExpiry && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#b5a9d0]">
                  <Clock className="h-3.5 w-3.5 text-[#a855f7]" />
                  Offer date reference: {formattedExpiry}
                </p>
              )}
            </div>

            {/* Right Offer Vault Details */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
                Exclusive Member Offer
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
                <span className="gold-text-gradient">
                  {offer?.title || "YOUR FIRST COURSE IS ON US!"}
                </span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#d4cceb]">
                {offer?.description ||
                  "Get one eligible course FREE with our exclusive CARDEXIO redeem code."}
              </p>

              {/* Unavailable Banner */}
              {isUnavailable && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p>
                    {offer?.status === "expired"
                      ? "This redeem code offer is currently expired and may no longer unlock courses inside the CARDEXIO app."
                      : "This redeem code offer is temporarily paused. Please check back later or verify availability inside the app."}
                  </p>
                </div>
              )}

              {/* Redeem Code Box */}
              <div className="mt-6 rounded-2xl border border-[#e6c687]/35 bg-[#08060f]/95 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a99ec4]">
                    Redeem Code
                  </span>
                  <button
                    type="button"
                    onClick={() => setRevealed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4cceb] transition-colors hover:text-[#e6c687]"
                  >
                    {revealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Hide
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Reveal
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex-1 overflow-x-auto rounded-xl border border-[#a855f7]/30 bg-[#120d22] px-4 py-3.5 text-center sm:text-left">
                    <code className="font-mono text-base font-semibold tracking-[0.12em] text-[#fde6a6] sm:text-lg">
                      {revealed ? codeValue : "•••• •••• •••• ••••"}
                    </code>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-gold-ghost inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-300" />
                        <span className="text-emerald-200">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#e6c687]" />
                        <span>{copyError ? "Select to Copy" : "Copy Code"}</span>
                      </>
                    )}
                  </button>
                </div>

                {isPlaceholder && (
                  <p className="mt-3 text-xs leading-relaxed text-[#e6c687]/90">
                    Notice: <strong>[YOUR_REDEEM_CODE]</strong> is a configurable
                    placeholder. No live code has been invented. Update it anytime
                    from the protected Admin panel once ready.
                  </p>
                )}
                {!isPlaceholder && offer?.isPublicNotice && (
                  <p className="mt-3 text-xs leading-relaxed text-[#b5a9d0]">
                    Public code notice: Anyone who receives this code may submit
                    it inside the app. Actual eligibility and redemption limits
                    are enforced solely by the CARDEXIO backend.
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={settings.apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal-primary inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  <Download className="h-4 w-4 text-[#f5e1b5]" />
                  Download App to Redeem
                </a>
                <a
                  href="#download"
                  className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3.5 text-xs font-medium text-[#d4cceb] transition-colors hover:border-[#a855f7]/45 hover:text-white"
                >
                  APK Install Steps
                </a>
              </div>

              {/* 7-Step Redemption Instructions */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9cff0]">
                  Redemption Instructions
                </h3>
                <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {REDEMPTION_STEPS.map((step, index) => (
                    <li
                      key={index}
                      className={`flex items-start gap-3 text-sm text-[#c6bddc] ${
                        index === REDEMPTION_STEPS.length - 1
                          ? "sm:col-span-2"
                          : ""
                      }`}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#e6c687]/40 bg-[#170e2e] font-mono text-[11px] font-semibold text-[#e6c687]">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Security Notice */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#a855f7]/25 bg-[#0e091b]/80 p-4 text-xs leading-relaxed text-[#b5a9d0]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#a855f7]" />
                <div>
                  <span className="font-semibold text-[#e4ddfb]">
                    Verification Notice:
                  </span>{" "}
                  This website never independently validates codes or grants
                  course access. All code validation happens exclusively through
                  the secure CARDEXIO backend inside the Android app.
                  {offer?.redemptionLimitNote
                    ? ` ${offer.redemptionLimitNote}`
                    : ""}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
