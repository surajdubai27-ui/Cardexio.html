import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { adminSessions, adminUsers } from "@/db/schema";
import { eq, gt, and, count } from "drizzle-orm";

const SESSION_COOKIE_NAME = "cardexio_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, keyBuf.length);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export async function createAdminSession(userId: number): Promise<{
  token: string;
  expiresAt: Date;
}> {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(adminSessions).values({
    id: tokenHash,
    userId,
    expiresAt,
  });

  return { token: rawToken, expiresAt };
}

export async function deleteAdminSessionByToken(rawToken: string): Promise<void> {
  const tokenHash = hashToken(rawToken);
  await db.delete(adminSessions).where(eq(adminSessions.id, tokenHash));
}

export function attachSessionCookie(
  res: NextResponse,
  token: string,
  expiresAt: Date
): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export interface AdminSessionUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export async function getCurrentAdmin(): Promise<AdminSessionUser | null> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!rawToken) return null;

    const tokenHash = hashToken(rawToken);
    const now = new Date();
    const rows = await db
      .select({
        id: adminUsers.id,
        email: adminUsers.email,
        name: adminUsers.name,
        role: adminUsers.role,
      })
      .from(adminSessions)
      .innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
      .where(
        and(eq(adminSessions.id, tokenHash), gt(adminSessions.expiresAt, now))
      )
      .limit(1);

    const user = rows[0];
    if (!user || user.role !== "admin") return null;
    return user;
  } catch {
    return null;
  }
}

export async function requireAdminApi(): Promise<
  | { ok: true; user: AdminSessionUser }
  | { ok: false; response: NextResponse }
> {
  const user = await getCurrentAdmin();
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized. Admin sign-in required." },
        { status: 401 }
      ),
    };
  }
  return { ok: true, user };
}

export async function getAdminUserCount(): Promise<number> {
  const rows = await db.select({ total: count() }).from(adminUsers);
  return Number(rows[0]?.total ?? 0);
}

export async function getSessionCookieValue(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
}
