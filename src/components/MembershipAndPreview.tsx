"use client";

import React, { useState } from "react";
import {
  Crown,
  Shield,
  Sparkles,
  Check,
  Smartphone,
  Download,
  ImageIcon,
  X,
} from "lucide-react";
import type {
  PublicMembershipTier,
  PublicScreenshot,
  PublicSiteSettings,
} from "@/lib/site-data";

interface MembershipAndPreviewProps {
  membershipTiers: PublicMembershipTier[];
  screenshots: PublicScreenshot[];
  settings: PublicSiteSettings;
}

function getTierIcon(code: string) {
  if (code === "ROYAL_MEMBER") return Crown;
  if (code === "SHADOW_PRO") return Sparkles;
  return Shield;
}

export function MembershipAndPreview({
  membershipTiers,
  screenshots,
  settings,
}: MembershipAndPreviewProps) {
  const [lightboxShot, setLightboxShot] = useState<PublicScreenshot | null>(null);

  const hasVerifiedTiers = membershipTiers.some((t) => t.isVerified);

  return (
    <>
      {/* MEMBERSHIP EXPERIENCE */}
      <section
        id="membership"
        className="relative scroll-mt-20 border-y border-white/5 bg-[#07050c] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 45% at 50% 100%, rgba(230,198,135,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
              Membership Structure
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
              <span className="violet-text-gradient">Membership Experience</span>
            </h2>
            <p className="mt-4 text-base text-[#b9aed4]">
              {hasVerifiedTiers
                ? "Verified membership options currently configured for CARDEXIO."
                : "CARDEXIO organizes member access into three tiers inside the app. Exact pricing and benefits are intentionally withheld until verified from the live app configuration."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {membershipTiers.map((tier) => {
              const Icon = getTierIcon(tier.code);
              const isRoyal = tier.code === "ROYAL_MEMBER";
              return (
                <article
                  key={tier.id}
                  className={`flex flex-col rounded-3xl p-6 sm:p-7 ${
                    isRoyal ? "glass-panel-gold" : "glass-panel"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isRoyal
                          ? "border-[#e6c687]/50 bg-[#e6c687]/12 text-[#e6c687]"
                          : "border-[#a855f7]/35 bg-[#1b0f35] text-[#d8b4fe]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-[#0c0816] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b9aed4]">
                      {tier.isVerified ? "Verified" : "Pending App Data"}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[0.08em] text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#b9aed4]">{tier.tagline}</p>

                  {tier.isVerified && tier.priceLabel && (
                    <div className="mt-5 border-y border-white/10 py-3.5">
                      <span className="font-display text-2xl font-semibold text-[#e6c687]">
                        {tier.priceLabel}
                      </span>
                    </div>
                  )}

                  {tier.isVerified && tier.benefits.length > 0 ? (
                    <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#d4cceb]">
                      {tier.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e6c687]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-6 flex-1 rounded-2xl border border-white/5 bg-[#090612]/90 p-4 text-xs leading-relaxed text-[#9e94b8]">
                      Verified benefits and pricing are displayed directly
                      inside the CARDEXIO Android app. No unverified perks are
                      listed here.
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {hasVerifiedTiers && (
            <p className="mt-6 text-center text-xs text-[#9e94b8]">
              Always confirm final membership eligibility and current billing
              terms inside the CARDEXIO app before subscribing.
            </p>
          )}
        </div>
      </section>

      {/* SCREENSHOTS & APP PREVIEW */}
      <section
        id="preview"
        className="relative scroll-mt-20 bg-[#050507] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
              Mobile Interface
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
              <span className="gold-text-gradient">App Preview</span>
            </h2>
            <p className="mt-4 text-base text-[#b9aed4]">
              {screenshots.length > 0
                ? "Verified screenshots from the official CARDEXIO Android application."
                : "We never fabricate fake screenshots that pretend to show real app screens. Actual CARDEXIO Android screenshots will appear inside these frames once uploaded."}
            </p>
          </div>

          <div className="mt-12">
            {screenshots.length > 0 ? (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {screenshots.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setLightboxShot(shot)}
                    className="group mx-auto flex w-full max-w-[280px] flex-col items-center text-left focus:outline-none"
                  >
                    <div className="relative w-full rounded-[2.25rem] border border-[#e6c687]/35 bg-[#0c0816] p-2.5 shadow-[0_24px_60px_-20px_rgba(124,58,237,0.5)] transition-transform duration-300 group-hover:-translate-y-1.5">
                      <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/15" />
                      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.6rem] bg-[#050507]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.imageUrl}
                          alt={shot.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-white">
                      {shot.title}
                    </h3>
                    {shot.caption && (
                      <p className="mt-1 text-center text-xs text-[#b5a9d0]">
                        {shot.caption}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              /* Honest architectural phone frames */
              <div className="grid items-center justify-center gap-6 sm:grid-cols-3">
                {[
                  { label: "Home & Catalog Frame", sub: "Pending real app capture" },
                  { label: "Lesson & Player Frame", sub: "Pending real app capture", featured: true },
                  { label: "Redeem & Profile Frame", sub: "Pending real app capture" },
                ].map((frame) => (
                  <div
                    key={frame.label}
                    className={`mx-auto w-full max-w-[240px] rounded-[2.2rem] border p-2.5 ${
                      frame.featured
                        ? "border-[#e6c687]/40 bg-gradient-to-b from-[#170e2e] to-[#08060f] shadow-[0_24px_64px_-22px_rgba(124,58,237,0.55)]"
                        : "border-[#a855f7]/20 bg-[#0b0815]/90"
                    }`}
                  >
                    <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-white/12" />
                    <div className="flex aspect-[9/16] w-full flex-col items-center justify-center rounded-[1.6rem] border border-dashed border-white/10 bg-[#050507]/85 p-5 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#a855f7]/30 bg-[#140c28] text-[#e6c687]">
                        {frame.featured ? (
                          <Smartphone className="h-5 w-5" />
                        ) : (
                          <ImageIcon className="h-5 w-5" />
                        )}
                      </div>
                      <p className="mt-4 font-display text-sm font-semibold tracking-[0.04em] text-[#e4ddfb]">
                        {frame.label}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#8d82a8]">
                        {frame.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12 text-center">
              <a
                href={settings.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                <Download className="h-4 w-4 text-[#f5e1b5]" />
                Experience CARDEXIO on Android
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox for real screenshots */}
      {lightboxShot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.title}
          onClick={() => setLightboxShot(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxShot(null)}
            aria-label="Close screenshot preview"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0d0919] text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="max-h-[88vh] max-w-sm overflow-hidden rounded-3xl border border-[#e6c687]/40 bg-[#0a0712] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxShot.imageUrl}
              alt={lightboxShot.title}
              className="max-h-[76vh] w-auto rounded-2xl object-contain"
            />
            <p className="mt-3 text-center font-display text-sm text-white">
              {lightboxShot.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
