"use client";

import React from "react";
import Image from "next/image";
import {
  Download,
  ExternalLink,
  ShieldAlert,
  Smartphone,
  CheckCircle2,
  FolderDown,
  Lock,
} from "lucide-react";
import type { PublicSiteSettings } from "@/lib/site-data";

interface DownloadSectionProps {
  settings: PublicSiteSettings;
}

const INSTALL_STEPS = [
  {
    icon: ExternalLink,
    title: "1. Open Official Link",
    body: "Tap Download APK to open the external MediaFire download page in a new tab.",
  },
  {
    icon: FolderDown,
    title: "2. Save CARDEXIO.apk",
    body: "Download the APK file to your Android phone and locate it in your Downloads folder or notification bar.",
  },
  {
    icon: ShieldAlert,
    title: "3. Approve Unknown Source",
    body: "Android will ask permission to install apps outside Google Play. Allow this only for your browser or file manager.",
  },
  {
    icon: CheckCircle2,
    title: "4. Install & Sign In",
    body: "Complete installation, open CARDEXIO, sign in, and visit Redeem Code inside the app if you have an eligible offer code.",
  },
];

export function DownloadSection({ settings }: DownloadSectionProps) {
  return (
    <section
      id="download"
      className="relative scroll-mt-20 bg-[#050507] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
            Official Android Release
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
            <span className="violet-text-gradient">Download CARDEXIO</span>
          </h2>
          <p className="mt-4 text-base text-[#b9aed4]">
            Get the Android application directly through our official MediaFire
            download link. Zero fake counters, zero exaggerated claims—only the
            exact link you need.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* App Card */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#e6c687]/40 shadow-[0_0_28px_-8px_rgba(168,85,247,0.65)]">
                  <Image
                    src="/images/cardexio-app-icon.png"
                    alt="CARDEXIO Android application icon"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[0.08em] text-white">
                    {settings.brandName}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#e6c687]">
                    <Smartphone className="h-3.5 w-3.5" />
                    Android Application (APK)
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#c6bddc]">
                Structured learning courses, study notes, interactive quizzes,
                progress tracking, membership tiers, and in-app redeem code
                support designed for mobile-first Android learners.
              </p>

              {/* Honest Metadata List */}
              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#9e94b8]">Distribution</dt>
                  <dd className="text-right font-medium text-[#f5f3ff]">
                    External Mirror (MediaFire)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#9e94b8]">Compatibility</dt>
                  <dd className="text-right font-medium text-[#f5f3ff]">
                    {settings.apkVerifiedCompatibility
                      ? settings.apkVerifiedCompatibility
                      : "Android device (exact min OS pending verification)"}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#9e94b8]">Hosted on Site?</dt>
                  <dd className="text-right font-medium text-[#e6c687]">
                    No — opens MediaFire
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={settings.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white"
              >
                <Download className="h-4 w-4 text-[#f5e1b5]" />
                Download APK
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              <p className="text-center text-[11px] leading-relaxed text-[#9e94b8]">
                Direct link:{" "}
                <a
                  href={settings.apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-[#c6bddc] underline underline-offset-2 hover:text-[#e6c687]"
                >
                  mediafire.com/.../CARDEXIO.apk
                </a>
              </p>

              {/* Fallback guidance */}
              <div className="rounded-xl border border-white/10 bg-[#0b0815] p-3.5 text-xs leading-relaxed text-[#b0a5cb]">
                <span className="font-semibold text-[#e4ddfb]">
                  MediaFire unavailable?
                </span>{" "}
                Wait a few moments and retry, check your mobile network
                connection, or reach out through the{" "}
                <a
                  href="#support"
                  className="text-[#e6c687] underline underline-offset-2"
                >
                  Support section
                </a>{" "}
                below to request an updated official mirror.
              </div>
            </div>
          </div>

          {/* Install Steps & Security Warning */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {INSTALL_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="glass-panel rounded-2xl p-5 transition-colors hover:border-[#a855f7]/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#a855f7]/30 bg-[#180f30] text-[#e6c687]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold tracking-[0.04em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#b9aed4]">
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Security Warning Card */}
            <div className="rounded-2xl border border-[#e6c687]/35 bg-gradient-to-br from-[#19112b] to-[#0a0712] p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e6c687]/40 bg-[#e6c687]/10 text-[#e6c687]">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#f5e1b5]">
                    Security &amp; External APK Notice
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6bddc]">
                    Because <strong>CARDEXIO.apk</strong> is downloaded outside
                    Google Play, Android will display a security prompt asking
                    you to approve installation from an unknown source. Only
                    download from the exact link published on this official
                    website, and avoid third-party re-uploads.
                  </p>
                  {settings.apkStatusMessage && (
                    <p className="mt-2 text-xs text-[#9e94b8]">
                      {settings.apkStatusMessage}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
