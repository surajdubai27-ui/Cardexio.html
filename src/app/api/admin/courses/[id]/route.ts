import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { courses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";
import { courseInputSchema } from "@/lib/validation";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid course ID." }, { status: 400 });
  }

  try {
    const body = await req.json().catch(() => null);
    const parsed = courseInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid course data." },
        { status: 400 }
      );
    }

    const updated = await db
      .update(courses)
      .set(parsed.data)
      .where(eq(courses.id, numId))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, course: updated[0] });
  } catch (err) {
    console.error("Update course error:", err);
    return NextResponse.json(
      { error: "Unable to update course." },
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
    return NextResponse.json({ error: "Invalid course ID." }, { status: 400 });
  }

  try {
    const deleted = await db
      .delete(courses)
      .where(eq(courses.id, numId))
      .returning({ id: courses.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete course error:", err);
    return NextResponse.json(
      { error: "Unable to delete course." },
      { status: 500 }
    );
  }
}
