import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  siteSettings,
  offers,
  courses,
  membershipTiers,
  appScreenshots,
  faqs,
  supportInquiries,
} from "@/db/schema";
import { asc, desc, eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { getFirebaseIntegrationStatus } from "@/lib/firebase-config";
import { parseJsonArray, type SocialLinkItem } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const [
      settingsRows,
      offerRows,
      courseRows,
      tierRows,
      screenshotRows,
      faqRows,
      inquiryRows,
    ] = await Promise.all([
      db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
      db
        .select()
        .from(offers)
        .where(eq(offers.slug, "first-course-free"))
        .limit(1),
      db
        .select()
        .from(courses)
        .orderBy(asc(courses.sortOrder), asc(courses.id)),
      db
        .select()
        .from(membershipTiers)
        .orderBy(asc(membershipTiers.sortOrder), asc(membershipTiers.id)),
      db
        .select()
        .from(appScreenshots)
        .orderBy(asc(appScreenshots.sortOrder), asc(appScreenshots.id)),
      db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id)),
      db
        .select()
        .from(supportInquiries)
        .orderBy(desc(supportInquiries.createdAt)),
    ]);

    const s = settingsRows[0];
    return NextResponse.json({
      settings: s
        ? {
            ...s,
            socialLinks: parseJsonArray<SocialLinkItem>(s.socialLinksJson, []),
          }
        : null,
      offer: offerRows[0] ?? null,
      courses: courseRows,
      membershipTiers: tierRows.map((t) => ({
        ...t,
        benefits: parseJsonArray<string>(t.benefitsJson, []),
      })),
      screenshots: screenshotRows,
      faqs: faqRows,
      inquiries: inquiryRows,
      firebaseStatus: getFirebaseIntegrationStatus(),
    });
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json(
      { error: "Unable to load admin overview." },
      { status: 500 }
    );
  }
}
