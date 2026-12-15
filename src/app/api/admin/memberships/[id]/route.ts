import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { membershipTiers } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { membershipUpdateSchema } from "@/lib/validation";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid tier ID." }, { status: 400 });
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = membershipUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid tier data." },
        { status: 400 }
      );
    }

    const updated = await db
      .update(membershipTiers)
      .set({
        name: parsed.data.name,
        tagline: parsed.data.tagline,
        priceLabel: parsed.data.priceLabel,
        benefitsJson: JSON.stringify(parsed.data.benefits),
        isVerified: parsed.data.isVerified,
        sortOrder: parsed.data.sortOrder,
      })
      .where(eq(membershipTiers.id, numId))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ error: "Tier not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update membership tier error:", err);
    return NextResponse.json(
      { error: "Unable to update membership tier." },
      { status: 500 }
    );
  }
}
