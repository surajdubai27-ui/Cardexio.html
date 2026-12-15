import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { appScreenshots } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireAdminApi } from "@/lib/auth";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "Invalid screenshot ID." }, { status: 400 });
  }

  try {
    const deleted = await db
      .delete(appScreenshots)
      .where(eq(appScreenshots.id, numId))
      .returning({ id: appScreenshots.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "Screenshot not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete screenshot error:", err);
    return NextResponse.json(
      { error: "Unable to delete screenshot." },
      { status: 500 }
    );
  }
}
