import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { offerUpdateSchema } from "@/lib/validation";

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = offerUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid offer payload." },
        { status: 400 }
      );
    }

    const values = {
      title: parsed.data.title,
      description: parsed.data.description,
      redeemCode: parsed.data.redeemCode,
      eligibleCourseLabel: parsed.data.eligibleCourseLabel,
      startDate: parsed.data.startDate,
      expiryDate: parsed.data.expiryDate,
      status: parsed.data.status,
      redemptionLimitNote: parsed.data.redemptionLimitNote,
      isPublicNotice: parsed.data.isPublicNotice,
      updatedAt: new Date(),
    };

    const existing = await db
      .select({ id: offers.id })
      .from(offers)
      .where(eq(offers.slug, "first-course-free"))
      .limit(1);

    if (existing.length === 0) {
      await db
        .insert(offers)
        .values({ slug: "first-course-free", ...values });
    } else {
      await db
        .update(offers)
        .set(values)
        .where(eq(offers.slug, "first-course-free"));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update offer error:", err);
    return NextResponse.json(
      { error: "Unable to save offer." },
      { status: 500 }
    );
  }
}
