"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  PlayCircle,
  BookOpen,
  FileText,
  Brain,
  Award,
  TrendingUp,
  Crown,
  Gift,
  Search,
  X,
  Download,
  ArrowRight,
  Layers,
} from "lucide-react";
import type { PublicCourse, PublicSiteSettings } from "@/lib/site-data";

interface FeaturesAndCoursesProps {
  courses: PublicCourse[];
  settings: PublicSiteSettings;
}

const FEATURES = [
  {
    icon: PlayCircle,
    title: "Video Lessons",
    description:
      "Structured video lessons designed for clear, mobile-friendly study directly inside the CARDEXIO app.",
  },
  {
    icon: BookOpen,
    title: "Premium Courses",
    description:
      "Curated learning tracks organized into digestible modules. Availability and pricing follow the live app catalog.",
  },
  {
    icon: FileText,
    title: "Notes & Resources",
    description:
      "Supporting study notes and reference material attached to eligible lessons for faster revision.",
  },
  {
    icon: Brain,
    title: "Interactive Quizzes",
    description:
      "Practice checks and quizzes inside supported courses to test understanding as you move forward.",
  },
  {
    icon: Award,
    title: "Certificates",
    description:
      "Completion certificates where supported by individual course rules inside the CARDEXIO application.",
  },
  {
    icon: TrendingUp,
    title: "Learning Progress",
    description:
      "Keep track of your active modules and study milestones within your signed-in student profile.",
  },
  {
    icon: Crown,
    title: "Membership Access",
    description:
      "Tiered access options (Free, Shadow Pro, and Royal Member) governed by verified app configuration.",
  },
  {
    icon: Gift,
    title: "Redeem Code System",
    description:
      "Secure in-app redemption flow for eligible promotional offers and free-course unlock codes.",
  },
];

export function FeaturesAndCourses({
  courses,
  settings,
}: FeaturesAndCoursesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [activeCourse, setActiveCourse] = useState<PublicCourse | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(courses.map((c) => c.category)));
    return ["All", ...unique];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const catMatch =
        selectedCategory === "All" || c.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [courses, selectedCategory, query]);

  return (
    <>
      {/* APP FEATURES */}
      <section
        id="features"
        className="relative scroll-mt-20 bg-[#07050c] py-20 sm:py-28 border-y border-white/5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 50% 0%, rgba(124,58,237,0.14) 0%, transparent 72%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
              Academy Ecosystem
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
              <span className="violet-text-gradient">Built for Focused Growth</span>
            </h2>
            <p className="mt-4 text-base text-[#b9aed4]">
              Core learning experiences designed inside the CARDEXIO Android
              app. Exact feature availability depends on each course and your
              in-app membership configuration.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="glass-panel group flex flex-col rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e6c687]/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#a855f7]/35 bg-gradient-to-br from-[#231245] to-[#0f0a1d] text-[#e6c687] transition-colors group-hover:border-[#e6c687]/60">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold tracking-[0.04em] text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b5a9d0]">
                    {feat.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSES SHOWCASE */}
      <section
        id="courses"
        className="relative scroll-mt-20 bg-[#050507] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c687]">
                Official Course Catalog
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.04em] sm:text-4xl">
                <span className="gold-text-gradient">Explore Courses</span>
              </h2>
              <p className="mt-3 text-base text-[#b9aed4]">
                Displaying only verified courses configured in the CARDEXIO
                database. We never publish placeholder courses, invented prices,
                or fake student ratings.
              </p>
            </div>

            {courses.length > 0 && (
              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9e94b8]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search courses..."
                  aria-label="Search courses"
                  className="w-full rounded-xl border border-[#a855f7]/30 bg-[#0d0919] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#7d7298] focus:border-[#e6c687]/60 focus:outline-none"
                />
              </div>
            )}
          </div>

          {courses.length === 0 ? (
            /* Honest Luxury Empty State */
            <div className="glass-panel mt-12 flex flex-col items-center rounded-3xl px-6 py-16 text-center sm:px-10 sm:py-20">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e6c687]/35 bg-gradient-to-br from-[#231245] to-[#0b0815] text-[#e6c687] shadow-[0_0_32px_-8px_rgba(168,85,247,0.65)]">
                <Layers className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-[0.04em] text-white">
                Course Catalog Pending Sync
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#b9aed4] sm:text-base">
                No verified courses have been published to this website yet.
                Download the CARDEXIO Android app to browse the live catalog
                directly, or publish verified courses inside the protected Admin
                panel.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={settings.apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal-primary inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  <Download className="h-4 w-4 text-[#f5e1b5]" />
                  Browse in Android App
                </a>
                <a
                  href="#offer"
                  className="btn-gold-ghost inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  <Gift className="h-4 w-4 text-[#e6c687]" />
                  View Free Course Offer
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Category Pills */}
              <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => {
                  const active = cat === selectedCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                        active
                          ? "border-[#e6c687]/70 bg-[#7c3aed]/30 text-[#fde6a6]"
                          : "border-white/10 bg-[#0d0919] text-[#b9aed4] hover:border-[#a855f7]/45 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {filteredCourses.length === 0 ? (
                <div className="glass-panel mt-8 rounded-2xl p-10 text-center text-sm text-[#b9aed4]">
                  No courses matched your current filter. Try clearing your
                  search term.
                </div>
              ) : (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCourses.map((course) => (
                    <article
                      key={course.id}
                      className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-[#e6c687]/45"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#1d1038] via-[#0c0816] to-[#050507]">
                        {course.thumbnailUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={course.thumbnailUrl}
                            alt={course.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <BookOpen className="h-10 w-10 text-[#a855f7]/60" />
                          </div>
                        )}
                        <span className="absolute top-3 left-3 rounded-full border border-[#e6c687]/35 bg-[#050507]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3dfb1] backdrop-blur-md">
                          {course.category}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-xl font-semibold tracking-[0.03em] text-white">
                          {course.title}
                        </h3>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#b9aed4]">
                          {course.shortDescription}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                          <div>
                            <span className="block text-[10px] uppercase tracking-[0.12em] text-[#8d82a8]">
                              Price
                            </span>
                            <span className="font-semibold text-[#e6c687]">
                              {course.priceLabel}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="block text-[10px] uppercase tracking-[0.12em] text-[#8d82a8]">
                              Access
                            </span>
                            <span className="font-medium text-[#ddd6fe]">
                              {course.membershipEligibility}
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveCourse(course)}
                            className="btn-royal-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                          >
                            View Details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <Link
                            href={`/courses/${course.slug}`}
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-[#d4cceb] transition-colors hover:border-[#e6c687]/50 hover:text-[#e6c687]"
                            aria-label={`Open full page for ${course.title}`}
                          >
                            <ArrowRight className="h-4 w-4 -rotate-45" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Course Details Modal */}
      {activeCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeCourse.title}
          onClick={() => setActiveCourse(null)}
        >
          <div
            className="glass-panel-gold relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCourse(null)}
              aria-label="Close course details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0c0816] text-[#d4cceb] hover:border-[#e6c687]/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-full border border-[#e6c687]/35 bg-[#e6c687]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f3dfb1]">
              {activeCourse.category}
            </span>
            <h3 className="mt-4 pr-10 font-display text-2xl font-semibold text-white sm:text-3xl">
              {activeCourse.title}
            </h3>

            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <div className="rounded-xl border border-white/10 bg-[#0c0816] px-4 py-2">
                <span className="block text-[10px] uppercase tracking-[0.12em] text-[#8d82a8]">
                  Price
                </span>
                <span className="font-semibold text-[#e6c687]">
                  {activeCourse.priceLabel}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0c0816] px-4 py-2">
                <span className="block text-[10px] uppercase tracking-[0.12em] text-[#8d82a8]">
                  Membership Eligibility
                </span>
                <span className="font-medium text-[#e4ddfb]">
                  {activeCourse.membershipEligibility}
                </span>
              </div>
            </div>

            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-[#d4cceb] sm:text-base">
              {activeCourse.fullDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <a
                href={settings.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                <Download className="h-4 w-4" />
                Open in CARDEXIO App
              </a>
              <Link
                href={`/courses/${activeCourse.slug}`}
                className="btn-gold-ghost inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
              >
                Full Course Page
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
