import { z } from "zod";

export function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isSafeHref(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("#")) return true;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

export const safeUrlSchema = z
  .string()
  .trim()
  .refine(isSafeUrl, "Must be a valid HTTPS URL or relative path");

export const optionalSafeUrlSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((v) => (v && v.length > 0 ? v : null))
  .refine((v) => v === null || isSafeUrl(v), "Must be a valid HTTPS URL or relative path");

export const optionalSafeHrefSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((v) => (v && v.length > 0 ? v : null))
  .refine((v) => v === null || isSafeHref(v), "Must be HTTPS, mailto:, anchor, or relative path");

export const socialLinkSchema = z.object({
  label: z.string().trim().min(1).max(40),
  url: z.string().trim().refine(isSafeUrl, "Social link must use https://"),
});

export const siteSettingsUpdateSchema = z.object({
  brandName: z.string().trim().min(2).max(60),
  apkDownloadUrl: z
    .string()
    .trim()
    .refine(isSafeUrl, "APK download URL must use https://"),
  apkVerifiedCompatibility: z
    .string()
    .trim()
    .max(160)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  apkStatusMessage: z
    .string()
    .trim()
    .max(240)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  announcementEnabled: z.boolean(),
  announcementText: z
    .string()
    .trim()
    .max(200)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  announcementHref: optionalSafeHrefSchema,
  heroHeadline: z.string().trim().min(5).max(160),
  heroSubtext: z.string().trim().min(5).max(320),
  aboutHeadline: z.string().trim().min(5).max(160),
  aboutBody: z.string().trim().min(10).max(2000),
  supportWhatsapp: z
    .string()
    .trim()
    .max(40)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null))
    .refine(
      (v) => v === null || /^\+?[0-9\s\-()]{7,25}$/.test(v),
      "Enter a valid phone/WhatsApp number with country code"
    ),
  supportEmail: z
    .string()
    .trim()
    .max(120)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null))
    .refine(
      (v) => v === null || z.string().email().safeParse(v).success,
      "Enter a valid email address"
    ),
  socialLinks: z.array(socialLinkSchema).max(10).optional().default([]),
});

export const offerUpdateSchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(5).max(600),
  redeemCode: z.string().trim().min(2).max(80),
  eligibleCourseLabel: z
    .string()
    .trim()
    .max(160)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  startDate: z
    .string()
    .optional()
    .nullable()
    .transform((v) => (v && v.trim().length > 0 ? new Date(v) : null))
    .refine((d) => d === null || !Number.isNaN(d.getTime()), "Invalid start date"),
  expiryDate: z
    .string()
    .optional()
    .nullable()
    .transform((v) => (v && v.trim().length > 0 ? new Date(v) : null))
    .refine((d) => d === null || !Number.isNaN(d.getTime()), "Invalid expiry date"),
  status: z.enum(["placeholder", "active", "paused", "expired"]),
  redemptionLimitNote: z
    .string()
    .trim()
    .max(240)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  isPublicNotice: z.boolean(),
});

export const courseInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  title: z.string().trim().min(2).max(120),
  shortDescription: z.string().trim().min(5).max(260),
  fullDescription: z.string().trim().min(10).max(4000),
  category: z.string().trim().min(2).max(60),
  priceLabel: z.string().trim().min(1).max(60),
  membershipEligibility: z.string().trim().min(2).max(100),
  thumbnailUrl: optionalSafeUrlSchema,
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const membershipUpdateSchema = z.object({
  name: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(2).max(160),
  priceLabel: z
    .string()
    .trim()
    .max(60)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  benefits: z.array(z.string().trim().min(1).max(160)).max(20).default([]),
  isVerified: z.boolean(),
  sortOrder: z.number().int().min(0).max(99).default(0),
});

export const screenshotInputSchema = z.object({
  title: z.string().trim().min(2).max(80),
  caption: z
    .string()
    .trim()
    .max(200)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  imageUrl: safeUrlSchema,
  sortOrder: z.number().int().min(0).max(999).default(0),
});

export const faqInputSchema = z.object({
  question: z.string().trim().min(4).max(200),
  answer: z.string().trim().min(4).max(2000),
  category: z.string().trim().min(2).max(40).default("general"),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

export const supportInquiryInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  contact: z
    .string()
    .trim()
    .min(5, "Please enter your email or WhatsApp contact")
    .max(120),
  subject: z.string().trim().min(3, "Please enter a brief subject").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters describing your question")
    .max(2000),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const setupAdminSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  name: z.string().trim().min(2).max(60),
  password: z.string().min(12, "Admin password must be at least 12 characters").max(128),
  setupToken: z.string().trim().optional(),
});
