import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#f5f3ff]">
      <header className="border-b border-white/10 bg-[#050507]/90">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <BrandMark />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#c6bddc] hover:text-[#e6c687]"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="font-display text-3xl font-semibold gold-text-gradient">
          Terms of Use
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.14em] text-[#9e94b8]">
          Template Notice — Review and customize before final public launch
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#c6bddc]">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              1. Promotional Offers &amp; Redeem Codes
            </h2>
            <p className="mt-2">
              Promotional redeem codes displayed on this site are informational
              and subject to availability, expiry dates, and redemption limits
              enforced strictly inside the CARDEXIO Android application backend.
              This website does not independently grant course access.
            </p>
          </section>
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              2. APK Installation Outside Google Play
            </h2>
            <p className="mt-2">
              CARDEXIO is distributed via MediaFire as an Android APK file.
              Ensure you download exclusively from the exact official URL shown
              on this website. Android may prompt you to confirm installation of
              an app from an unknown source.
            </p>
          </section>
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              3. Learning Outcomes
            </h2>
            <p className="mt-2">
              CARDEXIO provides educational tools and courses without making
              guaranteed promises regarding employment, income, or external
              certifications.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
