import "dotenv/config";
import crypto from "crypto";
import { db, pool } from "./index";
import {
  siteSettings,
  offers,
  membershipTiers,
  faqs,
  adminUsers,
} from "./schema";
import { eq } from "drizzle-orm";

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function seed() {
  console.log("Seeding CARDEXIO official database defaults...");

  // 1. Site Settings (singleton row id = 1)
  await db
    .insert(siteSettings)
    .values({
      id: 1,
      brandName: "CARDEXIO",
      apkDownloadUrl:
        "https://www.mediafire.com/file/zwn4whx740or7m8/CARDEXIO.apk/file",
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
        "CARDEXIO is a focused Android learning platform built for learners who want structured courses, practical study materials, and steady personal progress in one clean, distraction-free experience. Every detail is designed around clarity, disciplined growth, and honest learning tools—without exaggerated claims or empty hype.",
      supportWhatsapp: null,
      supportEmail: null,
      socialLinksJson: "[]",
    })
    .onConflictDoNothing({ target: siteSettings.id });

  // 2. Exclusive Free Course Offer (EXACT placeholder — no invented code!)
  await db
    .insert(offers)
    .values({
      slug: "first-course-free",
      title: "YOUR FIRST COURSE IS ON US!",
      description:
        "Get one eligible course FREE with our exclusive CARDEXIO redeem code.",
      redeemCode: "[YOUR_REDEEM_CODE]",
      eligibleCourseLabel:
        "One eligible course (eligibility verified inside the CARDEXIO app)",
      startDate: null,
      expiryDate: null,
      status: "placeholder",
      redemptionLimitNote:
        "Redeem code availability, usage limits, and eligibility are enforced strictly inside the CARDEXIO Android application backend.",
      isPublicNotice: true,
    })
    .onConflictDoNothing({ target: offers.slug });

  // 3. Membership Tiers (NO invented prices or benefits — isVerified = false until configured!)
  const defaultTiers = [
    {
      code: "FREE",
      name: "FREE",
      tagline: "Starting tier inside the CARDEXIO Android app.",
      priceLabel: null,
      benefitsJson: "[]",
      isVerified: false,
      sortOrder: 1,
    },
    {
      code: "SHADOW_PRO",
      name: "SHADOW PRO",
      tagline: "Intermediate membership tier configured inside CARDEXIO.",
      priceLabel: null,
      benefitsJson: "[]",
      isVerified: false,
      sortOrder: 2,
    },
    {
      code: "ROYAL_MEMBER",
      name: "ROYAL MEMBER",
      tagline: "Top membership tier configured inside CARDEXIO.",
      priceLabel: null,
      benefitsJson: "[]",
      isVerified: false,
      sortOrder: 3,
    },
  ];

  for (const tier of defaultTiers) {
    await db
      .insert(membershipTiers)
      .values(tier)
      .onConflictDoNothing({ target: membershipTiers.code });
  }

  // 4. Honest FAQs covering all 8 prompt topics (idempotent check)
  const existingFaqs = await db.select().from(faqs);
  if (existingFaqs.length === 0) {
    await db.insert(faqs).values([
      {
        question: "What is CARDEXIO?",
        answer:
          "CARDEXIO is an Android learning academy app designed to bring courses, study notes, quizzes, progress tracking, membership options, and redeem-code access into one focused mobile experience.",
        category: "general",
        sortOrder: 1,
        isPublished: true,
      },
      {
        question: "How do I download the app?",
        answer:
          "Tap any 'Download App' or 'Download APK' button on this website. It opens the official CARDEXIO APK mirror hosted on MediaFire in a new tab so you can save the file to your Android device.",
        category: "download",
        sortOrder: 2,
        isPublished: true,
      },
      {
        question: "How do I install the APK?",
        answer:
          "After downloading CARDEXIO.apk from MediaFire, open the file from your Downloads folder or notification shade. Because this APK is distributed outside Google Play, Android will ask you to allow 'Install unknown apps' for your browser or file manager. Only approve if you downloaded from our official link.",
        category: "download",
        sortOrder: 3,
        isPublished: true,
      },
      {
        question: "How can I unlock a free course?",
        answer:
          "Check the Exclusive Free Course Offer section on this page for the active public redeem code (currently marked as [YOUR_REDEEM_CODE] until configured). Copy the code, install CARDEXIO, sign in, and submit the code inside the app to check eligibility.",
        category: "offer",
        sortOrder: 4,
        isPublished: true,
      },
      {
        question: "Where do I enter the redeem code?",
        answer:
          "Open the CARDEXIO Android app, sign in to your account, navigate to the 'Redeem Code' option inside the app, enter the code, and submit it. This website does not independently unlock or verify codes.",
        category: "offer",
        sortOrder: 5,
        isPublished: true,
      },
      {
        question: "What happens if my code does not work?",
        answer:
          "Codes may fail if they are still placeholders, entered with typos, expired, paused, already redeemed, or have reached their usage limit inside the app's backend. Double-check the exact characters and check the offer status on this page.",
        category: "offer",
        sortOrder: 6,
        isPublished: true,
      },
      {
        question: "How can I access premium courses?",
        answer:
          "Browse available courses inside the CARDEXIO Android app to view verified pricing, membership eligibility (Free, Shadow Pro, or Royal Member), and real-time enrollment details.",
        category: "courses",
        sortOrder: 7,
        isPublished: true,
      },
      {
        question: "How can I contact support?",
        answer:
          "If direct WhatsApp, email, or social links are configured, they appear in the Contact & Support section on this site. You can also submit a message using the Support Inquiry form right below the FAQ section.",
        category: "support",
        sortOrder: 8,
        isPublished: true,
      },
    ]);
  }

  // 5. Optional Environment-Driven Admin User Creation (ZERO hardcoded credentials!)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME?.trim() || "CARDEXIO Owner";

  if (adminEmail && adminPassword && adminPassword.length >= 12) {
    const existing = await db
      .select({ id: adminUsers.id })
      .from(adminUsers)
      .where(eq(adminUsers.email, adminEmail))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(adminUsers).values({
        email: adminEmail,
        name: adminName,
        passwordHash: hashPassword(adminPassword),
        role: "admin",
      });
      console.log(`Admin account created for ${adminEmail}.`);
    } else {
      console.log(`Admin account already exists for ${adminEmail}.`);
    }
  } else {
    console.log(
      "Skipping admin creation (set ADMIN_EMAIL and ADMIN_PASSWORD >= 12 chars in .env to seed an admin account)."
    );
  }

  console.log("Seed complete. Note: Zero fake courses, screenshots, ratings, or redeem codes were inserted.");
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await pool.end();
  });
