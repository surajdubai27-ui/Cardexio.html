import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { siteSettingsUpdateSchema } from "@/lib/validation";

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = siteSettingsUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid settings payload." },
        { status: 400 }
      );
    }

    const socialLinksJson = JSON.stringify(parsed.data.socialLinks ?? []);
    const payload = {
      brandName: parsed.data.brandName,
      apkDownloadUrl: parsed.data.apkDownloadUrl,
      apkVerifiedCompatibility: parsed.data.apkVerifiedCompatibility,
      apkStatusMessage: parsed.data.apkStatusMessage,
      announcementEnabled: parsed.data.announcementEnabled,
      announcementText: parsed.data.announcementText,
      announcementHref: parsed.data.announcementHref,
      heroHeadline: parsed.data.heroHeadline,
      heroSubtext: parsed.data.heroSubtext,
      aboutHeadline: parsed.data.aboutHeadline,
      aboutBody: parsed.data.aboutBody,
      supportWhatsapp: parsed.data.supportWhatsapp,
      supportEmail: parsed.data.supportEmail,
      socialLinksJson,
      updatedAt: new Date(),
    };

    const existing = await db
      .select({ id: siteSettings.id })
      .from(siteSettings)
      .where(eq(siteSettings.id, 1))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(siteSettings).values({ id: 1, ...payload });
    } else {
      await db.update(siteSettings).set(payload).where(eq(siteSettings.id, 1));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update settings error:", err);
    return NextResponse.json(
      { error: "Unable to save settings." },
      { status: 500 }
    );
  }
}
