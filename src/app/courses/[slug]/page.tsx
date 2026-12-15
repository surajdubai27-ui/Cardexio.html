import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, BookOpen, ShieldCheck } from "lucide-react";
import { getPublishedCourseBySlug, getPublicSiteData } from "@/lib/site-data";
import { BrandMark } from "@/components/BrandMark";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [course, siteData] = await Promise.all([
    getPublishedCourseBySlug(slug),
    getPublicSiteData(),
  ]);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#050507] text-[#f5f3ff]">
      <header className="border-b border-white/10 bg-[#050507]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Back to CARDEXIO Home">
            <BrandMark name={siteData.settings.brandName} />
          </Link>
          <Link
            href="/#courses"
            className="inline-flex items-center gap-1.5 text-sm text-[#c6bddc] hover:text-[#e6c687]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Courses
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <article className="glass-panel-gold overflow-hidden rounded-3xl">
          <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#231245] via-[#0e091b] to-[#050507]">
            {course.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={course.thumbnailUrl}
                alt={course.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <BookOpen className="h-14 w-14 text-[#e6c687]/60" />
              </div>
            )}
            <span className="absolute top-4 left-4 rounded-full border border-[#e6c687]/40 bg-[#050507]/85 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#f3dfb1]">
              {course.category}
            </span>
          </div>

          <div className="p-6 sm:p-10">
            <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-3 text-base text-[#c6bddc]">
              {course.shortDescription}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0a0712] p-4">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#9e94b8]">
                  Price
                </span>
                <span className="mt-1 block font-display text-xl font-semibold text-[#e6c687]">
                  {course.priceLabel}
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0a0712] p-4">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#9e94b8]">
                  Membership Eligibility
                </span>
                <span className="mt-1 block text-lg font-medium text-white">
                  {course.membershipEligibility}
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h2 className="font-display text-lg font-semibold text-[#f3dfb1]">
                Course Overview
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#d4cceb] sm:text-base">
                {course.fullDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteData.settings.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                <Download className="h-4 w-4 text-[#f5e1b5]" />
                Download CARDEXIO App
              </a>
              <Link
                href="/#offer"
                className="btn-gold-ghost inline-flex min-h-[52px] items-center justify-center rounded-2xl px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
              >
                Check Free Course Offer
              </Link>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-[#9e94b8]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#a855f7]" />
              Final enrollment, pricing, and redeem-code eligibility are always
              verified inside the CARDEXIO Android app.
            </p>
          </div>
        </article>
      </main>
    </div>
  );
}
