"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Mail,
  MessageCircle,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
  Crown,
  ShieldCheck,
  Compass,
} from "lucide-react";
import type { PublicFaq, PublicSiteSettings } from "@/lib/site-data";

interface AboutFaqSupportProps {
  settings: PublicSiteSettings;
  faqs: PublicFaq[];
}

export function AboutFaqSupport({ settings, faqs }: AboutFaqSupportProps) {
  const [openFaqId, setOpenFaqId] = useState<number | null>(
    faqs[0]?.id ?? null
  );

  // Support Inquiry Form State
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const aboutLines = settings.aboutHeadline
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const cleanWhatsapp = settings.supportWhatsapp
    ? settings.supportWhatsapp.replace(/[^0-9]/g, "")
    : null;
  const hasDirectContact = Boolean(
    cleanWhatsapp ||
      settings.supportEmail ||
      settings.socialLinks.length > 0
  );

  async function handleSubmitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/support-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Please check your details and try again.");
      } else {
        setSubmitSuccess(
          data.message || "Your message has been saved for the CARDEXIO team."
        );
        setName("");
        setContact("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setSubmitError("Network error. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* ABOUT CARDEXIO */}
      <section
        id="about"
        className="relative scroll-mt-20 border-y border-white/5 bg-[#07050c] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
                About CARDEXIO
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[0.04em] sm:text-4xl lg:text-5xl">
                {aboutLines.map((line, i) => (
                  <span
                    key={i}
                    className={`block ${
                      i === aboutLines.length - 1
                        ? "gold-text-gradient"
                        : "violet-text-gradient"
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#c6bddc] sm:text-lg">
                {settings.aboutBody}
              </p>
            </div>

            <div className="grid gap-4 lg:col-span-5">
              {[
                {
                  icon: Compass,
                  title: "Structured Direction",
                  text: "Focused course modules and notes built to help learners study calmly on Android without clutter.",
                },
                {
                  icon: ShieldCheck,
                  title: "Honest & Transparent",
                  text: "No fabricated statistics, guaranteed income claims, or unverified reviews. Clear communication from day one.",
                },
                {
                  icon: Crown,
                  title: "Built Around Growth",
                  text: "Consistent tools—courses, quizzes, progress tracking, and redeem offers—that support steady learning.",
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="glass-panel flex items-start gap-4 rounded-2xl p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e6c687]/35 bg-[#170e2e] text-[#e6c687]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#b5a9d0]">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="relative scroll-mt-20 bg-[#050507] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
              Common Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
              <span className="violet-text-gradient">
                Frequently Asked Questions
              </span>
            </h2>
          </div>

          <div className="mt-12 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#e6c687]/40 bg-[#100a20]"
                      : "border-[#a855f7]/20 bg-[#0b0815] hover:border-[#a855f7]/35"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-semibold text-[#f5f3ff] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#e6c687] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/5 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#c6bddc] sm:px-6 sm:text-[15px]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT & SUPPORT */}
      <section
        id="support"
        className="relative scroll-mt-20 border-t border-white/5 bg-[#07050c] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Verified Direct Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
                Help &amp; Assistance
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
                <span className="gold-text-gradient">Contact &amp; Support</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#b9aed4] sm:text-base">
                Need help downloading the APK or redeeming a course code? We
                only show verified contact channels configured by the CARDEXIO
                team—never placeholder emails or fake phone numbers.
              </p>

              <div className="mt-8 space-y-3">
                {cleanWhatsapp && (
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4 transition-colors hover:border-emerald-400/45"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                        <MessageCircle className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-xs uppercase tracking-[0.12em] text-[#9e94b8]">
                          WhatsApp Support
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {settings.supportWhatsapp}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#9e94b8]" />
                  </a>
                )}

                {settings.supportEmail && (
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4 transition-colors hover:border-[#e6c687]/45"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a855f7]/15 text-[#e6c687]">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-xs uppercase tracking-[0.12em] text-[#9e94b8]">
                          Support Email
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {settings.supportEmail}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#9e94b8]" />
                  </a>
                )}

                {settings.socialLinks.length > 0 && (
                  <div className="glass-panel rounded-2xl p-4">
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#9e94b8]">
                      Official Channels
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {settings.socialLinks.map((social) => (
                        <a
                          key={social.url}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#a855f7]/30 bg-[#140d28] px-3.5 py-1.5 text-xs font-medium text-[#e4ddfb] transition-colors hover:border-[#e6c687]/55 hover:text-[#e6c687]"
                        >
                          {social.label}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {!hasDirectContact && (
                  <div className="rounded-2xl border border-dashed border-[#a855f7]/30 bg-[#0d0919]/70 p-5 text-sm leading-relaxed text-[#b5a9d0]">
                    Direct WhatsApp, email, and social links are currently
                    pending configuration. Please use the inquiry form to leave
                    a message for the team.
                  </div>
                )}
              </div>
            </div>

            {/* Working Support Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmitInquiry}
                className="glass-panel rounded-3xl p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold tracking-[0.04em] text-white">
                  Send a Support Inquiry
                </h3>
                <p className="mt-1.5 text-xs text-[#9e94b8]">
                  Messages are securely stored in the website database for
                  review by the CARDEXIO team.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[#c6bddc]"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-xl border border-[#a855f7]/25 bg-[#08060f] px-4 py-3 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687]/65 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[#c6bddc]"
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      required
                      minLength={5}
                      maxLength={120}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="How we can reach you"
                      className="mt-1.5 w-full rounded-xl border border-[#a855f7]/25 bg-[#08060f] px-4 py-3 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687]/65 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="inquiry-subject"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-[#c6bddc]"
                  >
                    Subject
                  </label>
                  <input
                    id="inquiry-subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="APK install help, redeem code question, etc."
                    className="mt-1.5 w-full rounded-xl border border-[#a855f7]/25 bg-[#08060f] px-4 py-3 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687]/65 focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-[#c6bddc]"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your question clearly..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#a855f7]/25 bg-[#08060f] px-4 py-3 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687]/65 focus:outline-none"
                  />
                </div>

                {submitError && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                {submitSuccess && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-royal-primary mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Saving Inquiry..." : "Submit Inquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
