import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appScreenshots } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { screenshotInputSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json().catch(() => null);
    const parsed = screenshotInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid screenshot data." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(appScreenshots)
      .values(parsed.data)
      .returning();

    return NextResponse.json({ ok: true, screenshot: created }, { status: 201 });
  } catch (err) {
    console.error("Create screenshot error:", err);
    return NextResponse.json(
      { error: "Unable to add screenshot." },
      { status: 500 }
    );
  }
}
