import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { setupAdminSchema } from "@/lib/validation";
import {
  getAdminUserCount,
  hashPassword,
  createAdminSession,
  attachSessionCookie,
} from "@/lib/auth";

function safeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  try {
    const adminCount = await getAdminUserCount();
    if (adminCount > 0) {
      return NextResponse.json(
        { error: "Admin account is already initialized." },
        { status: 403 }
      );
    }

    const expectedToken = process.env.ADMIN_SETUP_TOKEN;
    const allowOpenSetup = process.env.ALLOW_INITIAL_ADMIN_SETUP === "true";

    if (!expectedToken && !allowOpenSetup) {
      return NextResponse.json(
        {
          error:
            "Initial HTTP admin setup is disabled for security. Configure ADMIN_EMAIL and ADMIN_PASSWORD in .env and run the database seed script, or set ADMIN_SETUP_TOKEN.",
        },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = setupAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid setup payload." },
        { status: 400 }
      );
    }

    if (expectedToken) {
      const provided =
        parsed.data.setupToken || req.headers.get("x-setup-token") || "";
      if (!provided || !safeEquals(provided, expectedToken)) {
        return NextResponse.json(
          { error: "Invalid setup token." },
          { status: 403 }
        );
      }
    }

    const [created] = await db
      .insert(adminUsers)
      .values({
        email: parsed.data.email.toLowerCase(),
        name: parsed.data.name,
        passwordHash: hashPassword(parsed.data.password),
        role: "admin",
      })
      .returning({
        id: adminUsers.id,
        email: adminUsers.email,
        name: adminUsers.name,
        role: adminUsers.role,
      });

    const { token, expiresAt } = await createAdminSession(created.id);
    const res = NextResponse.json({ ok: true, user: created }, { status: 201 });
    attachSessionCookie(res, token, expiresAt);
    return res;
  } catch (err) {
    console.error("Admin setup error:", err);
    return NextResponse.json(
      { error: "Unable to initialize admin account." },
      { status: 500 }
    );
  }
}
