"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Settings,
  Gift,
  BookOpen,
  Crown,
  Image as ImageIcon,
  HelpCircle,
  Inbox,
  LogOut,
  ExternalLink,
  Save,
  Trash2,
  Plus,
  LayoutDashboard,
  CheckCircle2,
  AlertCircle,
  Database,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { AdminSessionUser } from "@/lib/auth";

type TabKey =
  | "overview"
  | "settings"
  | "offer"
  | "courses"
  | "memberships"
  | "screenshots"
  | "faqs"
  | "inquiries";

interface SocialLink {
  label: string;
  url: string;
}

interface AdminSettings {
  brandName: string;
  apkDownloadUrl: string;
  apkVerifiedCompatibility: string | null;
  apkStatusMessage: string | null;
  announcementEnabled: boolean;
  announcementText: string | null;
  announcementHref: string | null;
  heroHeadline: string;
  heroSubtext: string;
  aboutHeadline: string;
  aboutBody: string;
  supportWhatsapp: string | null;
  supportEmail: string | null;
  socialLinks: SocialLink[];
}

interface AdminOffer {
  title: string;
  description: string;
  redeemCode: string;
  eligibleCourseLabel: string | null;
  startDate: string | null;
  expiryDate: string | null;
  status: "placeholder" | "active" | "paused" | "expired";
  redemptionLimitNote: string | null;
  isPublicNotice: boolean;
}

interface AdminCourse {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  priceLabel: string;
  membershipEligibility: string;
  thumbnailUrl: string | null;
  isPublished: boolean;
  sortOrder: number;
}

interface AdminTier {
  id: number;
  code: string;
  name: string;
  tagline: string;
  priceLabel: string | null;
  benefits: string[];
  isVerified: boolean;
  sortOrder: number;
}

interface AdminScreenshot {
  id: number;
  title: string;
  caption: string | null;
  imageUrl: string;
  sortOrder: number;
}

interface AdminFaq {
  id: number;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  isPublished: boolean;
}

interface AdminInquiry {
  id: number;
  name: string;
  contact: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface OverviewData {
  settings: AdminSettings | null;
  offer: AdminOffer | null;
  courses: AdminCourse[];
  membershipTiers: AdminTier[];
  screenshots: AdminScreenshot[];
  faqs: AdminFaq[];
  inquiries: AdminInquiry[];
  firebaseStatus: {
    configured: boolean;
    mode: string;
    note: string;
  };
}

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "offer", label: "Exclusive Offer", icon: Gift },
  { key: "settings", label: "Settings & Links", icon: Settings },
  { key: "courses", label: "Courses", icon: BookOpen },
  { key: "memberships", label: "Memberships", icon: Crown },
  { key: "screenshots", label: "Screenshots", icon: ImageIcon },
  { key: "faqs", label: "FAQs", icon: HelpCircle },
  { key: "inquiries", label: "Inquiries", icon: Inbox },
];

export function AdminConsole({ user }: { user: AdminSessionUser }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Settings Form
  const [settingsForm, setSettingsForm] = useState<AdminSettings>({
    brandName: "CARDEXIO",
    apkDownloadUrl: "https://www.mediafire.com/file/zwn4whx740or7m8/CARDEXIO.apk/file",
    apkVerifiedCompatibility: "",
    apkStatusMessage: "",
    announcementEnabled: false,
    announcementText: "",
    announcementHref: "",
    heroHeadline: "",
    heroSubtext: "",
    aboutHeadline: "",
    aboutBody: "",
    supportWhatsapp: "",
    supportEmail: "",
    socialLinks: [],
  });
  const [socialLinksText, setSocialLinksText] = useState("[]");

  // Offer Form
  const [offerForm, setOfferForm] = useState<AdminOffer>({
    title: "",
    description: "",
    redeemCode: "[YOUR_REDEEM_CODE]",
    eligibleCourseLabel: "",
    startDate: "",
    expiryDate: "",
    status: "placeholder",
    redemptionLimitNote: "",
    isPublicNotice: true,
  });

  // New Course Form
  const [newCourse, setNewCourse] = useState({
    slug: "",
    title: "",
    shortDescription: "",
    fullDescription: "",
    category: "Core",
    priceLabel: "",
    membershipEligibility: "All Members",
    thumbnailUrl: "",
    sortOrder: 0,
    isPublished: true,
  });

  // New Screenshot Form
  const [newShot, setNewShot] = useState({
    title: "",
    caption: "",
    imageUrl: "",
    sortOrder: 0,
  });

  // New FAQ Form
  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: "",
    category: "general",
    sortOrder: 10,
    isPublished: true,
  });

  function notify(type: "ok" | "err", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }

  const applyOverviewPayload = useCallback((json: OverviewData) => {
    setData(json);
    if (json.settings) {
      setSettingsForm({
        ...json.settings,
        apkVerifiedCompatibility: json.settings.apkVerifiedCompatibility ?? "",
        apkStatusMessage: json.settings.apkStatusMessage ?? "",
        announcementText: json.settings.announcementText ?? "",
        announcementHref: json.settings.announcementHref ?? "",
        supportWhatsapp: json.settings.supportWhatsapp ?? "",
        supportEmail: json.settings.supportEmail ?? "",
      });
      setSocialLinksText(JSON.stringify(json.settings.socialLinks ?? [], null, 2));
    }
    if (json.offer) {
      setOfferForm({
        ...json.offer,
        eligibleCourseLabel: json.offer.eligibleCourseLabel ?? "",
        startDate: json.offer.startDate ? json.offer.startDate.slice(0, 10) : "",
        expiryDate: json.offer.expiryDate ? json.offer.expiryDate.slice(0, 10) : "",
        redemptionLimitNote: json.offer.redemptionLimitNote ?? "",
      });
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const json = (await res.json()) as OverviewData;
      applyOverviewPayload(json);
    } catch {
      notify("err", "Unable to load admin data.");
    } finally {
      setLoading(false);
    }
  }, [applyOverviewPayload, router]);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/overview", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const json = (await res.json()) as OverviewData;
        if (active) applyOverviewPayload(json);
      })
      .catch(() => {
        if (active) setToast({ type: "err", text: "Unable to load admin data." });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applyOverviewPayload, router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    let parsedSocial: SocialLink[] = [];
    try {
      const maybe = JSON.parse(socialLinksText || "[]");
      if (!Array.isArray(maybe)) throw new Error("Must be JSON array");
      parsedSocial = maybe;
    } catch {
      notify("err", "Social links must be a valid JSON array of { label, url }.");
      return;
    }

    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...settingsForm, socialLinks: parsedSocial }),
    });
    const out = await res.json();
    if (!res.ok) {
      notify("err", out.error || "Failed to save settings.");
      return;
    }
    notify("ok", "Site settings saved.");
    loadData();
  }

  async function handleSaveOffer(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/offer", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(offerForm),
    });
    const out = await res.json();
    if (!res.ok) {
      notify("err", out.error || "Failed to save offer.");
      return;
    }
    notify("ok", "Exclusive offer updated.");
    loadData();
  }

  async function handleCreateCourse(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newCourse,
        sortOrder: Number(newCourse.sortOrder) || 0,
      }),
    });
    const out = await res.json();
    if (!res.ok) {
      notify("err", out.error || "Failed to add course.");
      return;
    }
    setNewCourse({
      slug: "",
      title: "",
      shortDescription: "",
      fullDescription: "",
      category: "Core",
      priceLabel: "",
      membershipEligibility: "All Members",
      thumbnailUrl: "",
      sortOrder: 0,
      isPublished: true,
    });
    notify("ok", "Course published to catalog.");
    loadData();
  }

  async function handleDeleteCourse(id: number) {
    const res = await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
    if (!res.ok) {
      notify("err", "Failed to remove course.");
      return;
    }
    notify("ok", "Course removed.");
    loadData();
  }

  async function handleSaveTier(tier: AdminTier, benefitsText: string) {
    const benefits = benefitsText
      .split("\n")
      .map((b) => b.trim())
      .filter(Boolean);
    const res = await fetch(`/api/admin/memberships/${tier.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: tier.name,
        tagline: tier.tagline,
        priceLabel: tier.priceLabel || "",
        benefits,
        isVerified: tier.isVerified,
        sortOrder: tier.sortOrder,
      }),
    });
    const out = await res.json();
    if (!res.ok) {
      notify("err", out.error || "Failed to update membership tier.");
      return;
    }
    notify("ok", `${tier.name} tier saved.`);
    loadData();
  }

  async function handleAddScreenshot(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/screenshots", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newShot,
        sortOrder: Number(newShot.sortOrder) || 0,
      }),
    });
    const out = await res.json();
    if (!res.ok) {
      notify("err", out.error || "Failed to add screenshot.");
      return;
    }
    setNewShot({ title: "", caption: "", imageUrl: "", sortOrder: 0 });
    notify("ok", "Screenshot added.");
    loadData();
  }

  async function handleDeleteScreenshot(id: number) {
    const res = await fetch(`/api/admin/screenshots/${id}`, { method: "DELETE" });
    if (!res.ok) {
      notify("err", "Failed to delete screenshot.");
      return;
    }
    notify("ok", "Screenshot deleted.");
    loadData();
  }

  async function handleAddFaq(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newFaq,
        sortOrder: Number(newFaq.sortOrder) || 0,
      }),
    });
    const out = await res.json();
    if (!res.ok) {
      notify("err", out.error || "Failed to add FAQ.");
      return;
    }
    setNewFaq({
      question: "",
      answer: "",
      category: "general",
      sortOrder: 10,
      isPublished: true,
    });
    notify("ok", "FAQ added.");
    loadData();
  }

  async function handleDeleteFaq(id: number) {
    const res = await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    if (!res.ok) {
      notify("err", "Failed to delete FAQ.");
      return;
    }
    notify("ok", "FAQ deleted.");
    loadData();
  }

  async function handleInquiryStatus(id: number, status: string) {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      notify("err", "Failed to update inquiry.");
      return;
    }
    notify("ok", "Inquiry updated.");
    loadData();
  }

  async function handleDeleteInquiry(id: number) {
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (!res.ok) {
      notify("err", "Failed to delete inquiry.");
      return;
    }
    notify("ok", "Inquiry deleted.");
    loadData();
  }

  return (
    <div className="min-h-screen bg-[#050507] text-[#f5f3ff]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#08060f]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark name="CARDEXIO" />
            <span className="hidden rounded-full border border-[#e6c687]/35 bg-[#e6c687]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3dfb1] sm:inline-flex">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#b5a9d0] md:inline">
              {user.email}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#d4cceb] hover:border-[#e6c687]/45 hover:text-white"
            >
              View Site
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium shadow-xl ${
            toast.type === "ok"
              ? "border-emerald-400/40 bg-[#0d1c16] text-emerald-200"
              : "border-rose-400/40 bg-[#230d15] text-rose-200"
          }`}
        >
          {toast.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          {toast.text}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Horizontal Tabs */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold tracking-[0.06em] transition-colors ${
                  active
                    ? "border-[#e6c687]/65 bg-[#7c3aed]/25 text-[#fde6a6]"
                    : "border-white/10 bg-[#0c0816] text-[#b5a9d0] hover:border-[#a855f7]/40 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {loading || !data ? (
          <div className="glass-panel rounded-3xl p-12 text-center text-sm text-[#b5a9d0]">
            Loading CARDEXIO admin workspace...
          </div>
        ) : activeTab === "overview" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Courses Published", value: data.courses.length },
                { label: "Screenshots Uploaded", value: data.screenshots.length },
                { label: "Published FAQs", value: data.faqs.length },
                { label: "Support Inquiries", value: data.inquiries.length },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel rounded-2xl p-5">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#9e94b8]">
                    {stat.label}
                  </span>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#e6c687]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="glass-panel-gold rounded-3xl p-6">
              <div className="flex items-start gap-3">
                <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#e6c687]" />
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Backend &amp; Firebase Integration Status
                  </h2>
                  <p className="mt-2 text-sm text-[#d4cceb]">
                    Active Mode:{" "}
                    <strong className="text-[#e6c687]">
                      {data.firebaseStatus.mode}
                    </strong>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#b5a9d0]">
                    {data.firebaseStatus.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === "offer" ? (
          <form onSubmit={handleSaveOffer} className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              Exclusive Free Course Offer
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Offer Title">
                <input
                  type="text"
                  required
                  value={offerForm.title}
                  onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="Redeem Code (use [YOUR_REDEEM_CODE] while pending)">
                <input
                  type="text"
                  required
                  value={offerForm.redeemCode}
                  onChange={(e) => setOfferForm({ ...offerForm, redeemCode: e.target.value })}
                  className={`${INPUT_CLS} font-mono text-[#fde6a6]`}
                />
              </Field>
            </div>
            <Field label="Offer Description">
              <textarea
                rows={2}
                required
                value={offerForm.description}
                onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                className={INPUT_CLS}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Status">
                <select
                  value={offerForm.status}
                  onChange={(e) =>
                    setOfferForm({
                      ...offerForm,
                      status: e.target.value as AdminOffer["status"],
                    })
                  }
                  className={INPUT_CLS}
                >
                  <option value="placeholder">Placeholder (pending real code)</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="expired">Expired</option>
                </select>
              </Field>
              <Field label="Start Date (optional)">
                <input
                  type="date"
                  value={offerForm.startDate ?? ""}
                  onChange={(e) => setOfferForm({ ...offerForm, startDate: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="Expiry Date (optional)">
                <input
                  type="date"
                  value={offerForm.expiryDate ?? ""}
                  onChange={(e) => setOfferForm({ ...offerForm, expiryDate: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
            </div>
            <Field label="Eligible Course Label (optional)">
              <input
                type="text"
                value={offerForm.eligibleCourseLabel ?? ""}
                onChange={(e) =>
                  setOfferForm({ ...offerForm, eligibleCourseLabel: e.target.value })
                }
                className={INPUT_CLS}
              />
            </Field>
            <Field label="Redemption Limit Note (optional)">
              <input
                type="text"
                value={offerForm.redemptionLimitNote ?? ""}
                onChange={(e) =>
                  setOfferForm({ ...offerForm, redemptionLimitNote: e.target.value })
                }
                className={INPUT_CLS}
              />
            </Field>
            <label className="flex items-center gap-2.5 text-sm text-[#d4cceb]">
              <input
                type="checkbox"
                checked={offerForm.isPublicNotice}
                onChange={(e) =>
                  setOfferForm({ ...offerForm, isPublicNotice: e.target.checked })
                }
              />
              Display public-code usage warning notice
            </label>
            <button type="submit" className="btn-royal-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              <Save className="h-4 w-4" />
              Save Offer Configuration
            </button>
          </form>
        ) : activeTab === "settings" ? (
          <form onSubmit={handleSaveSettings} className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              Site Settings, APK Link &amp; Support Contacts
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Brand Name">
                <input
                  type="text"
                  required
                  value={settingsForm.brandName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="APK Download URL (HTTPS only)">
                <input
                  type="url"
                  required
                  value={settingsForm.apkDownloadUrl}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, apkDownloadUrl: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Verified Android Compatibility (leave empty if unverified)">
                <input
                  type="text"
                  placeholder="e.g. Android 8.0+"
                  value={settingsForm.apkVerifiedCompatibility ?? ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, apkVerifiedCompatibility: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="APK Status / Mirror Message">
                <input
                  type="text"
                  value={settingsForm.apkStatusMessage ?? ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, apkStatusMessage: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Hero Headline (use Enter for line break)">
                <textarea
                  rows={2}
                  required
                  value={settingsForm.heroHeadline}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="Hero Supporting Text">
                <textarea
                  rows={2}
                  required
                  value={settingsForm.heroSubtext}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, heroSubtext: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
            </div>
            <Field label="About Headline (use Enter for line break)">
              <input
                type="text"
                required
                value={settingsForm.aboutHeadline}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, aboutHeadline: e.target.value })
                }
                className={INPUT_CLS}
              />
            </Field>
            <Field label="About Story Body">
              <textarea
                rows={3}
                required
                value={settingsForm.aboutBody}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, aboutBody: e.target.value })
                }
                className={INPUT_CLS}
              />
            </Field>
            <div className="rounded-2xl border border-white/10 bg-[#08060f] p-4 space-y-3">
              <label className="flex items-center gap-2.5 text-sm font-medium text-[#e6c687]">
                <input
                  type="checkbox"
                  checked={settingsForm.announcementEnabled}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, announcementEnabled: e.target.checked })
                  }
                />
                Enable Top Announcement Banner
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Announcement Text">
                  <input
                    type="text"
                    value={settingsForm.announcementText ?? ""}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, announcementText: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="Announcement Link (optional)">
                  <input
                    type="text"
                    placeholder="#offer or https://..."
                    value={settingsForm.announcementHref ?? ""}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, announcementHref: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                </Field>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Verified WhatsApp Support Number (optional)">
                <input
                  type="text"
                  placeholder="+1234567890"
                  value={settingsForm.supportWhatsapp ?? ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, supportWhatsapp: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="Verified Support Email (optional)">
                <input
                  type="email"
                  placeholder="support@yourdomain.com"
                  value={settingsForm.supportEmail ?? ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, supportEmail: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
            </div>
            <Field label='Social Links JSON (e.g. [{"label":"Telegram","url":"https://t.me/..."}])'>
              <textarea
                rows={3}
                value={socialLinksText}
                onChange={(e) => setSocialLinksText(e.target.value)}
                className={`${INPUT_CLS} font-mono text-xs`}
              />
            </Field>
            <button type="submit" className="btn-royal-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              <Save className="h-4 w-4" />
              Save Settings
            </button>
          </form>
        ) : activeTab === "courses" ? (
          <div className="space-y-6">
            <form onSubmit={handleCreateCourse} className="glass-panel rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Add Verified Course
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Title">
                  <input
                    required
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="URL Slug (lowercase-hyphens)">
                  <input
                    required
                    placeholder="python-foundations"
                    value={newCourse.slug}
                    onChange={(e) => setNewCourse({ ...newCourse, slug: e.target.value })}
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="Category">
                  <input
                    required
                    value={newCourse.category}
                    onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                    className={INPUT_CLS}
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Actual Price Label">
                  <input
                    required
                    placeholder="Verified price"
                    value={newCourse.priceLabel}
                    onChange={(e) => setNewCourse({ ...newCourse, priceLabel: e.target.value })}
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="Membership Eligibility">
                  <input
                    required
                    value={newCourse.membershipEligibility}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, membershipEligibility: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="Thumbnail HTTPS URL (optional)">
                  <input
                    type="url"
                    value={newCourse.thumbnailUrl}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, thumbnailUrl: e.target.value })
                    }
                    className={INPUT_CLS}
                  />
                </Field>
              </div>
              <Field label="Short Description">
                <input
                  required
                  value={newCourse.shortDescription}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, shortDescription: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="Full Description">
                <textarea
                  rows={3}
                  required
                  value={newCourse.fullDescription}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, fullDescription: e.target.value })
                  }
                  className={INPUT_CLS}
                />
              </Field>
              <button type="submit" className="btn-royal-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <Plus className="h-4 w-4" />
                Publish Course
              </button>
            </form>

            <div className="space-y-3">
              {data.courses.length === 0 ? (
                <div className="glass-panel rounded-2xl p-8 text-center text-sm text-[#9e94b8]">
                  No courses published yet.
                </div>
              ) : (
                data.courses.map((c) => (
                  <div
                    key={c.id}
                    className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{c.title}</p>
                      <p className="text-xs text-[#9e94b8]">
                        /{c.slug} · {c.category} · {c.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteCourse(c.id)}
                      className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-200 hover:bg-rose-500/20"
                      aria-label={`Delete ${c.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : activeTab === "memberships" ? (
          <div className="grid gap-6 md:grid-cols-3">
            {data.membershipTiers.map((tier) => (
              <TierEditor key={tier.id} tier={tier} onSave={handleSaveTier} />
            ))}
          </div>
        ) : activeTab === "screenshots" ? (
          <div className="space-y-6">
            <form onSubmit={handleAddScreenshot} className="glass-panel rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Add Real App Screenshot
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Title">
                  <input
                    required
                    value={newShot.title}
                    onChange={(e) => setNewShot({ ...newShot, title: e.target.value })}
                    className={INPUT_CLS}
                  />
                </Field>
                <Field label="Image URL (HTTPS or /images/...)">
                  <input
                    required
                    value={newShot.imageUrl}
                    onChange={(e) => setNewShot({ ...newShot, imageUrl: e.target.value })}
                    className={INPUT_CLS}
                  />
                </Field>
              </div>
              <Field label="Caption (optional)">
                <input
                  value={newShot.caption}
                  onChange={(e) => setNewShot({ ...newShot, caption: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
              <button type="submit" className="btn-royal-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <Plus className="h-4 w-4" />
                Add Screenshot
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.screenshots.map((shot) => (
                <div key={shot.id} className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-white">{shot.title}</p>
                    <p className="truncate text-xs text-[#9e94b8]">{shot.imageUrl}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteScreenshot(shot.id)}
                    className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-200 hover:bg-rose-500/20"
                    aria-label={`Delete ${shot.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === "faqs" ? (
          <div className="space-y-6">
            <form onSubmit={handleAddFaq} className="glass-panel rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Add FAQ Entry
              </h2>
              <Field label="Question">
                <input
                  required
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
              <Field label="Answer">
                <textarea
                  rows={3}
                  required
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  className={INPUT_CLS}
                />
              </Field>
              <button type="submit" className="btn-royal-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <Plus className="h-4 w-4" />
                Add FAQ
              </button>
            </form>

            <div className="space-y-3">
              {data.faqs.map((f) => (
                <div key={f.id} className="glass-panel flex items-start justify-between gap-4 rounded-2xl p-4">
                  <div>
                    <p className="font-semibold text-white">{f.question}</p>
                    <p className="mt-1 text-xs text-[#b5a9d0]">{f.answer}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFaq(f.id)}
                    className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-200 hover:bg-rose-500/20"
                    aria-label="Delete FAQ"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {data.inquiries.length === 0 ? (
              <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#9e94b8]">
                No support inquiries received yet.
              </div>
            ) : (
              data.inquiries.map((inq) => (
                <div key={inq.id} className="glass-panel rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-white">{inq.subject}</h3>
                      <p className="text-xs text-[#e6c687]">
                        {inq.name} · {inq.contact}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#8e82a9]">
                        {new Date(inq.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={inq.status}
                        onChange={(e) => handleInquiryStatus(inq.id, e.target.value)}
                        className="rounded-lg border border-white/15 bg-[#0a0712] px-2.5 py-1.5 text-xs text-white"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-1.5 text-rose-200"
                        aria-label="Delete inquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm text-[#d4cceb]">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const INPUT_CLS =
  "w-full rounded-xl border border-[#a855f7]/25 bg-[#08060f] px-3.5 py-2.5 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687] focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#b9aed4]">
        {label}
      </label>
      {children}
    </div>
  );
}

function TierEditor({
  tier,
  onSave,
}: {
  tier: AdminTier;
  onSave: (tier: AdminTier, benefitsText: string) => void;
}) {
  const [local, setLocal] = useState(tier);
  const [benefitsText, setBenefitsText] = useState((tier.benefits ?? []).join("\n"));

  return (
    <div className="glass-panel flex flex-col gap-3 rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[#e6c687]">{tier.code}</span>
        <label className="flex items-center gap-1.5 text-xs text-[#d4cceb]">
          <input
            type="checkbox"
            checked={local.isVerified}
            onChange={(e) => setLocal({ ...local, isVerified: e.target.checked })}
          />
          Verified
        </label>
      </div>
      <Field label="Display Name">
        <input
          value={local.name}
          onChange={(e) => setLocal({ ...local, name: e.target.value })}
          className={INPUT_CLS}
        />
      </Field>
      <Field label="Tagline">
        <input
          value={local.tagline}
          onChange={(e) => setLocal({ ...local, tagline: e.target.value })}
          className={INPUT_CLS}
        />
      </Field>
      <Field label="Verified Price Label">
        <input
          placeholder="Leave blank if unverified"
          value={local.priceLabel ?? ""}
          onChange={(e) => setLocal({ ...local, priceLabel: e.target.value })}
          className={INPUT_CLS}
        />
      </Field>
      <Field label="Verified Benefits (one per line)">
        <textarea
          rows={4}
          value={benefitsText}
          onChange={(e) => setBenefitsText(e.target.value)}
          className={INPUT_CLS}
        />
      </Field>
      <button
        type="button"
        onClick={() => onSave(local, benefitsText)}
        className="btn-royal-primary mt-auto rounded-xl py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white"
      >
        Save Tier
      </button>
    </div>
  );
}
