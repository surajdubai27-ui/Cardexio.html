import { NextResponse } from "next/server";
import {
  getSessionCookieValue,
  deleteAdminSessionByToken,
  clearSessionCookie,
} from "@/lib/auth";

export async function POST() {
  try {
    const rawToken = await getSessionCookieValue();
    if (rawToken) {
      await deleteAdminSessionByToken(rawToken);
    }
    const res = NextResponse.json({ ok: true });
    clearSessionCookie(res);
    return res;
  } catch (err) {
    console.error("Logout error:", err);
    const res = NextResponse.json({ ok: true });
    clearSessionCookie(res);
    return res;
  }
}
