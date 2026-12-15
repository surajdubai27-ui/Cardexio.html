import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { courses } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { courseInputSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = courseInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid course data." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(courses)
      .values(parsed.data)
      .returning();

    return NextResponse.json({ ok: true, course: created }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("unique") || msg.includes("duplicate")) {
      return NextResponse.json(
        { error: "A course with that slug already exists." },
        { status: 409 }
      );
    }
    console.error("Create course error:", err);
    return NextResponse.json(
      { error: "Unable to create course." },
      { status: 500 }
    );
  }
}
