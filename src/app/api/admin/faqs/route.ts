import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { faqInputSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = faqInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid FAQ data." },
        { status: 400 }
      );
    }

    const [created] = await db.insert(faqs).values(parsed.data).returning();
    return NextResponse.json({ ok: true, faq: created }, { status: 201 });
  } catch (err) {
    console.error("Create FAQ error:", err);
    return NextResponse.json(
      { error: "Unable to create FAQ." },
      { status: 500 }
    );
  }
}
