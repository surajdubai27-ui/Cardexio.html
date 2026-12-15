import {
  pgTable,
  serial,
  integer,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adminSessions = pgTable("admin_sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey(),
  brandName: text("brand_name").notNull().default("CARDEXIO"),
  apkDownloadUrl: text("apk_download_url")
    .notNull()
    .default("https://www.mediafire.com/file/zwn4whx740or7m8/CARDEXIO.apk/file"),
  apkVerifiedCompatibility: text("apk_verified_compatibility"),
  apkStatusMessage: text("apk_status_message"),
  announcementEnabled: boolean("announcement_enabled").notNull().default(false),
  announcementText: text("announcement_text"),
  announcementHref: text("announcement_href"),
  heroHeadline: text("hero_headline")
    .notNull()
    .default("UNLOCK YOUR POTENTIAL.\nLEVEL UP YOUR FUTURE."),
  heroSubtext: text("hero_subtext")
    .notNull()
    .default(
      "Learn valuable skills, explore premium courses and build your future with CARDEXIO."
    ),
  aboutHeadline: text("about_headline")
    .notNull()
    .default("MORE THAN LEARNING.\nA NEW WAY TO LEVEL UP."),
  aboutBody: text("about_body")
    .notNull()
    .default(
      "CARDEXIO is a focused Android learning academy designed for ambitious learners who want structured courses, practical study resources, and steady progress in one modern workspace. We prioritize clarity, calm focus, and reliable access over hype or unrealistic promises."
    ),
  supportWhatsapp: text("support_whatsapp"),
  supportEmail: text("support_email"),
  socialLinksJson: text("social_links_json").notNull().default("[]"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const offers = pgTable("offers", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull().default("YOUR FIRST COURSE IS ON US!"),
  description: text("description")
    .notNull()
    .default(
      "Get one eligible course FREE with our exclusive CARDEXIO redeem code."
    ),
  redeemCode: text("redeem_code").notNull().default("[YOUR_REDEEM_CODE]"),
  eligibleCourseLabel: text("eligible_course_label"),
  startDate: timestamp("start_date"),
  expiryDate: timestamp("expiry_date"),
  status: text("status").notNull().default("placeholder"),
  redemptionLimitNote: text("redemption_limit_note"),
  isPublicNotice: boolean("is_public_notice").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  category: text("category").notNull(),
  priceLabel: text("price_label").notNull(),
  membershipEligibility: text("membership_eligibility").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const membershipTiers = pgTable("membership_tiers", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  priceLabel: text("price_label"),
  benefitsJson: text("benefits_json").notNull().default("[]"),
  isVerified: boolean("is_verified").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const appScreenshots = pgTable("app_screenshots", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  caption: text("caption"),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull().default("general"),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(true),
});

export const supportInquiries = pgTable("support_inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  contact: text("contact").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type OfferRow = typeof offers.$inferSelect;
export type CourseRow = typeof courses.$inferSelect;
export type MembershipTierRow = typeof membershipTiers.$inferSelect;
export type AppScreenshotRow = typeof appScreenshots.$inferSelect;
export type FaqRow = typeof faqs.$inferSelect;
export type SupportInquiryRow = typeof supportInquiries.$inferSelect;
