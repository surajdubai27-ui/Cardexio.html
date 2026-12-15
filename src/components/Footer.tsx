import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { PublicSiteSettings } from "@/lib/site-data";

interface FooterProps {
  settings: PublicSiteSettings;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#050507] pt-14 pb-28 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark name={settings.brandName} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9e94b8]">
              Official website for the CARDEXIO Android learning academy.
              Download the APK directly from MediaFire and complete course
              enrollment or code redemption inside the app.
            </p>
            <a
              href={settings.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-ghost mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
            >
              <Download className="h-3.5 w-3.5 text-[#e6c687]" />
              Download APK (MediaFire)
            </a>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c687]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[#b9aed4]">
              <li>
                <a href="#home" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white">
                  Courses
                </a>
              </li>
              <li>
                <a href="#offer" className="hover:text-white">
                  Exclusive Offer
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#download" className="hover:text-white">
                  Download App
                </a>
              </li>
              <li>
                <a href="#support" className="hover:text-white">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c687]">
              Transparency &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b9aed4]">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#8e82a9] hover:text-[#e6c687]"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-[#857a9e] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <p>
            APK downloads open externally on MediaFire. In-app redemption is
            verified solely by the CARDEXIO Android backend.
          </p>
        </div>
      </div>
    </footer>
  );
}
