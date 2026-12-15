import { db } from "@/db";
import {
  siteSettings,
  offers,
  courses,
  membershipTiers,
  appScreenshots,
  faqs,
} from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import {
  getFirebaseIntegrationStatus,
  type FirebaseIntegrationStatus,
} from "./firebase-config";

export interface SocialLinkItem {
  label: string;
  url: string;
}

export interface PublicSiteSettings {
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
  socialLinks: SocialLinkItem[];
}

export interface PublicOffer {
  id: number;
  slug: string;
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

export interface PublicCourse {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  priceLabel: string;
  membershipEligibility: string;
  thumbnailUrl: string | null;
  sortOrder: number;
}

export interface PublicMembershipTier {
  id: number;
  code: string;
  name: string;
  tagline: string;
  priceLabel: string | null;
  benefits: string[];
  isVerified: boolean;
  sortOrder: number;
}

export interface PublicScreenshot {
  id: number;
  title: string;
  caption: string | null;
  imageUrl: string;
  sortOrder: number;
}

export interface PublicFaq {
  id: number;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
}

export interface PublicSitePayload {
  settings: PublicSiteSettings;
  offer: PublicOffer | null;
  courses: PublicCourse[];
  membershipTiers: PublicMembershipTier[];
  screenshots: PublicScreenshot[];
  faqs: PublicFaq[];
  firebaseStatus: FirebaseIntegrationStatus;
}

const DEFAULT_APK_URL =
  "https://www.mediafire.com/file/zwn4whx740or7m8/CARDEXIO.apk/file";

export const DEFAULT_PUBLIC_SETTINGS: PublicSiteSettings = {
  brandName: "CARDEXIO",
  apkDownloadUrl: DEFAULT_APK_URL,
  apkVerifiedCompatibility: null,
  apkStatusMessage:
    "Download directly from the official MediaFire mirror link provided by CARDEXIO.",
  announcementEnabled: false,
  announcementText: null,
  announcementHref: null,
  heroHeadline: "UNLOCK YOUR POTENTIAL.\nLEVEL UP YOUR FUTURE.",
  heroSubtext:
    "Learn valuable skills, explore premium courses and build your future with CARDEXIO.",
  aboutHeadline: "MORE THAN LEARNING.\nA NEW WAY TO LEVEL UP.",
  aboutBody:
    "CARDEXIO is a focused Android learning platform built for learners who want structured courses, practical study materials, and steady personal progress in one clean, distraction-free experience.",
  supportWhatsapp: null,
  supportEmail: null,
  socialLinks: [],
};

export function parseJsonArray<T>(raw: string, fallback: T[] = []): T[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export async function getPublicSiteData(): Promise<PublicSitePayload> {
  const [settingsRows, offerRows, courseRows, tierRows, shotRows, faqRows] =
    await Promise.all([
      db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
      db
        .select()
        .from(offers)
        .where(eq(offers.slug, "first-course-free"))
        .limit(1),
      db
        .select()
        .from(courses)
        .where(eq(courses.isPublished, true))
        .orderBy(asc(courses.sortOrder), asc(courses.id)),
      db
        .select()
        .from(membershipTiers)
        .orderBy(asc(membershipTiers.sortOrder), asc(membershipTiers.id)),
      db
        .select()
        .from(appScreenshots)
        .orderBy(asc(appScreenshots.sortOrder), asc(appScreenshots.id)),
      db
        .select()
        .from(faqs)
        .where(eq(faqs.isPublished, true))
        .orderBy(asc(faqs.sortOrder), asc(faqs.id)),
    ]);

  const s = settingsRows[0];
  const settings: PublicSiteSettings = s
    ? {
        brandName: s.brandName,
        apkDownloadUrl: s.apkDownloadUrl,
        apkVerifiedCompatibility: s.apkVerifiedCompatibility,
        apkStatusMessage: s.apkStatusMessage,
        announcementEnabled: s.announcementEnabled,
        announcementText: s.announcementText,
        announcementHref: s.announcementHref,
        heroHeadline: s.heroHeadline,
        heroSubtext: s.heroSubtext,
        aboutHeadline: s.aboutHeadline,
        aboutBody: s.aboutBody,
        supportWhatsapp: s.supportWhatsapp,
        supportEmail: s.supportEmail,
        socialLinks: parseJsonArray<SocialLinkItem>(s.socialLinksJson, []).filter(
          (item) =>
            item &&
            typeof item.label === "string" &&
            typeof item.url === "string" &&
            item.url.startsWith("https://")
        ),
      }
    : DEFAULT_PUBLIC_SETTINGS;

  const rawOffer = offerRows[0];
  const now = new Date();
  let computedStatus: PublicOffer["status"] = "placeholder";
  if (rawOffer) {
    if (
      rawOffer.status === "placeholder" ||
      rawOffer.status === "paused" ||
      rawOffer.status === "expired"
    ) {
      computedStatus = rawOffer.status;
    } else if (rawOffer.expiryDate && rawOffer.expiryDate.getTime() < now.getTime()) {
      computedStatus = "expired";
    } else {
      computedStatus = "active";
    }
  }

  const offer: PublicOffer | null = rawOffer
    ? {
        id: rawOffer.id,
        slug: rawOffer.slug,
        title: rawOffer.title,
        description: rawOffer.description,
        redeemCode: rawOffer.redeemCode,
        eligibleCourseLabel: rawOffer.eligibleCourseLabel,
        startDate: rawOffer.startDate ? rawOffer.startDate.toISOString() : null,
        expiryDate: rawOffer.expiryDate ? rawOffer.expiryDate.toISOString() : null,
        status: computedStatus,
        redemptionLimitNote: rawOffer.redemptionLimitNote,
        isPublicNotice: rawOffer.isPublicNotice,
      }
    : null;

  return {
    settings,
    offer,
    courses: courseRows.map((c) => ({
      id: c.id,
      slug: c.slug,
      title: c.title,
      shortDescription: c.shortDescription,
      fullDescription: c.fullDescription,
      category: c.category,
      priceLabel: c.priceLabel,
      membershipEligibility: c.membershipEligibility,
      thumbnailUrl: c.thumbnailUrl,
      sortOrder: c.sortOrder,
    })),
    membershipTiers: tierRows.map((t) => ({
      id: t.id,
      code: t.code,
      name: t.name,
      tagline: t.tagline,
      priceLabel: t.priceLabel,
      benefits: parseJsonArray<string>(t.benefitsJson, []).filter(
        (b) => typeof b === "string" && b.trim().length > 0
      ),
      isVerified: t.isVerified,
      sortOrder: t.sortOrder,
    })),
    screenshots: shotRows.map((shot) => ({
      id: shot.id,
      title: shot.title,
      caption: shot.caption,
      imageUrl: shot.imageUrl,
      sortOrder: shot.sortOrder,
    })),
    faqs: faqRows.map((f) => ({
      id: f.id,
      question: f.question,
      answer: f.answer,
      category: f.category,
      sortOrder: f.sortOrder,
    })),
    firebaseStatus: getFirebaseIntegrationStatus(),
  };
}

export async function getPublishedCourseBySlug(
  slug: string
): Promise<PublicCourse | null> {
  const rows = await db
    .select()
    .from(courses)
    .where(eq(courses.slug, slug))
    .limit(1);
  const c = rows[0];
  if (!c || !c.isPublished) return null;
  return {
    id: c.id,
    slug: c.slug,
    title: c.title,
    shortDescription: c.shortDescription,
    fullDescription: c.fullDescription,
    category: c.category,
    priceLabel: c.priceLabel,
    membershipEligibility: c.membershipEligibility,
    thumbnailUrl: c.thumbnailUrl,
    sortOrder: c.sortOrder,
  };
}
