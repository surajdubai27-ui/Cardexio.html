import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.14em] text-[#9e94b8]">
          Template Notice — Review and customize before final public launch
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#c6bddc]">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              1. Information Collected by This Website
            </h2>
            <p className="mt-2">
              This public website stores only information you voluntarily submit
              through the Support Inquiry form (name, email or WhatsApp contact,
              subject, and message). We do not use invasive advertising trackers
              or sell personal information.
            </p>
          </section>
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              2. External APK Downloads
            </h2>
            <p className="mt-2">
              Download links direct visitors to MediaFire, an external third-party
              hosting service. Please review MediaFire&apos;s privacy policy before
              downloading files.
            </p>
          </section>
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              3. Admin Sessions &amp; Cookies
            </h2>
            <p className="mt-2">
              Essential HTTP-only session cookies are used strictly on the
              protected website administration portal (/admin) to authenticate
              authorized owners.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
