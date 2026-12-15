"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Download,
  Gift,
  BookOpen,
  HelpCircle,
  Home,
  Megaphone,
  ExternalLink,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { PublicSiteSettings } from "@/lib/site-data";

interface NavbarProps {
  settings: PublicSiteSettings;
}

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Courses", href: "#courses" },
  { label: "Exclusive Offer", href: "#offer" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ settings }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const showBanner =
    settings.announcementEnabled &&
    Boolean(settings.announcementText?.trim());

  return (
    <>
      {showBanner && (
        <div className="relative z-50 border-b border-[#e6c687]/25 bg-gradient-to-r from-[#170c2e] via-[#241047] to-[#170c2e] px-4 py-2 text-center text-xs text-[#f6e7c5]">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
            <Megaphone className="h-3.5 w-3.5 shrink-0 text-[#e6c687]" />
            <span className="truncate">{settings.announcementText}</span>
            {settings.announcementHref && (
              <a
                href={settings.announcementHref}
                target={
                  settings.announcementHref.startsWith("https://")
                    ? "_blank"
                    : undefined
                }
                rel={
                  settings.announcementHref.startsWith("https://")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#e6c687] underline underline-offset-4 hover:text-white"
              >
                Learn more
                {settings.announcementHref.startsWith("https://") && (
                  <ExternalLink className="h-3 w-3" />
                )}
              </a>
            )}
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#a855f7]/20 bg-[#050507]/88 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(124,58,237,0.45)]"
            : "border-b border-white/5 bg-[#050507]/60 backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <Link
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c687] rounded-xl"
            aria-label="CARDEXIO Home"
          >
            <BrandMark name={settings.brandName} />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#d4cceb] transition-colors hover:text-[#e6c687]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={settings.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download App
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={settings.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Get APK
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#a855f7]/30 bg-[#0d0919]/80 text-[#f5f3ff] transition-colors hover:border-[#e6c687]/60"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#050507]/96 backdrop-blur-2xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
            <BrandMark name={settings.brandName} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#a855f7]/30 bg-[#0d0919] text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 px-6 py-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-transparent px-4 py-3.5 font-display text-lg tracking-[0.08em] text-[#f5f3ff] transition-colors hover:border-[#a855f7]/25 hover:bg-[#130d24] hover:text-[#e6c687]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#support"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-transparent px-4 py-3.5 font-display text-lg tracking-[0.08em] text-[#f5f3ff] transition-colors hover:border-[#a855f7]/25 hover:bg-[#130d24] hover:text-[#e6c687]"
            >
              Support
            </a>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6">
              <a
                href={settings.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-royal-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white"
              >
                <Download className="h-4 w-4" />
                Download Android APK
              </a>
              <a
                href="#offer"
                onClick={() => setMenuOpen(false)}
                className="btn-gold-ghost inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em]"
              >
                <Gift className="h-4 w-4" />
                Claim Free Course
              </a>
              <p className="mt-2 text-center text-xs text-[#9e94b8]">
                APK hosted externally on MediaFire.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Native-Feel Bottom Quick Bar */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#a855f7]/25 bg-[#08060f]/92 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-5">
          <a
            href="#home"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium text-[#b9aed4] transition-colors hover:text-[#e6c687]"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </a>
          <a
            href="#offer"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium text-[#e6c687]"
          >
            <Gift className="h-4 w-4" />
            <span>Offer</span>
          </a>
          <a
            href="#courses"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium text-[#b9aed4] transition-colors hover:text-[#e6c687]"
          >
            <BookOpen className="h-4 w-4" />
            <span>Courses</span>
          </a>
          <a
            href="#faq"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium text-[#b9aed4] transition-colors hover:text-[#e6c687]"
          >
            <HelpCircle className="h-4 w-4" />
            <span>FAQ</span>
          </a>
          <a
            href={settings.apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 bg-[#7c3aed]/25 py-2.5 text-[10px] font-semibold text-white transition-colors hover:bg-[#7c3aed]/40"
          >
            <Download className="h-4 w-4 text-[#e6c687]" />
            <span>APK</span>
          </a>
        </div>
      </nav>
    </>
  );
}
