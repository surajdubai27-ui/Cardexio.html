import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { supportInquiries } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { z } from "zod";

const statusSchema = z.object({
  status: z.enum(["new", "reviewed", "resolved"]),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = statusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const updated = await db
      .update(supportInquiries)
      .set({ status: parsed.data.status })
      .where(eq(supportInquiries.id, numId))
      .returning({ id: supportInquiries.id });

    if (updated.length === 0) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update inquiry error:", err);
    return NextResponse.json(
      { error: "Unable to update inquiry." },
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
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  try {
    const deleted = await db
      .delete(supportInquiries)
      .where(eq(supportInquiries.id, numId))
      .returning({ id: supportInquiries.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete inquiry error:", err);
    return NextResponse.json(
      { error: "Unable to delete inquiry." },
      { status: 500 }
    );
  }
}
