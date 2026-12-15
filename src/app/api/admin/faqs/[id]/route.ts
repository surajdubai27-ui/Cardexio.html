import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { faqInputSchema } from "@/lib/validation";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid FAQ ID." }, { status: 400 });
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = faqInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid FAQ data." },
        { status: 400 }
      );
    }

    const updated = await db
      .update(faqs)
      .set(parsed.data)
      .where(eq(faqs.id, numId))
      .returning();
    if (updated.length === 0) {
      return NextResponse.json({ error: "FAQ not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, faq: updated[0] });
  } catch (err) {
    console.error("Update FAQ error:", err);
    return NextResponse.json(
      { error: "Unable to update FAQ." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid FAQ ID." }, { status: 400 });
  }

  try {
    const deleted = await db
      .delete(faqs)
      .where(eq(faqs.id, numId))
      .returning({ id: faqs.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "FAQ not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete FAQ error:", err);
    return NextResponse.json(
      { error: "Unable to delete FAQ." },
      { status: 500 }
    );
  }
}
