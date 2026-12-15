"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft, AlertCircle, ShieldCheck, KeyRound } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [adminConfigured, setAdminConfigured] = useState(true);
  const [setupAllowed, setSetupAllowed] = useState(false);
  const [setupTokenRequired, setSetupTokenRequired] = useState(false);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) {
          router.replace("/admin");
          return;
        }
        setAdminConfigured(Boolean(data.adminConfigured));
        setSetupAllowed(Boolean(data.setupAllowed));
        setSetupTokenRequired(Boolean(data.setupTokenRequired));
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSetup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          password,
          setupToken: setupToken || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to create admin account.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-4 py-12 text-[#f5f3ff]">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/">
            <BrandMark />
          </Link>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#e6c687]/35 bg-[#140d26] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3dfb1]">
            <Lock className="h-3 w-3 text-[#e6c687]" />
            Protected Admin Portal
          </p>
        </div>

        <div className="glass-panel-gold rounded-3xl p-6 sm:p-8">
          {checking ? (
            <p className="py-10 text-center text-sm text-[#b5a9d0]">
              Checking session status...
            </p>
          ) : !adminConfigured && !setupAllowed ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-[#e6c687]/35 bg-[#170f2e] p-4 text-sm text-[#f3dfb1]">
                <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-[#e6c687]" />
                <div>
                  <h1 className="font-display text-base font-semibold text-white">
                    No Admin Account Configured Yet
                  </h1>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#d4cceb]">
                    Zero admin credentials are embedded in source code. To
                    initialize your owner account securely, set{" "}
                    <code className="text-[#e6c687]">ADMIN_EMAIL</code> and{" "}
                    <code className="text-[#e6c687]">ADMIN_PASSWORD</code>{" "}
                    (minimum 12 characters) in your server environment and run{" "}
                    <code className="text-[#e6c687]">
                      npx tsx src/db/seed.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#9e94b8]">
                Alternatively, set{" "}
                <code className="text-[#d4cceb]">ADMIN_SETUP_TOKEN</code> in
                your environment to enable one-time setup directly from this
                page.
              </p>
            </div>
          ) : !adminConfigured && setupAllowed ? (
            <form onSubmit={handleSetup} className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-white">
                  Initialize Owner Account
                </h1>
                <p className="mt-1 text-xs text-[#b5a9d0]">
                  One-time setup. Disabled permanently once an admin exists.
                </p>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#c6bddc]">
                  Owner Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#a855f7]/30 bg-[#08060f] px-4 py-3 text-sm text-white focus:border-[#e6c687] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#c6bddc]">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#a855f7]/30 bg-[#08060f] px-4 py-3 text-sm text-white focus:border-[#e6c687] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#c6bddc]">
                  Strong Password (12+ chars)
                </label>
                <input
                  type="password"
                  required
                  minLength={12}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#a855f7]/30 bg-[#08060f] px-4 py-3 text-sm text-white focus:border-[#e6c687] focus:outline-none"
                />
              </div>
              {setupTokenRequired && (
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#c6bddc]">
                    Setup Token
                  </label>
                  <input
                    type="password"
                    required
                    value={setupToken}
                    onChange={(e) => setSetupToken(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#a855f7]/30 bg-[#08060f] px-4 py-3 text-sm text-white focus:border-[#e6c687] focus:outline-none"
                  />
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-royal-primary w-full rounded-xl py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
              >
                {submitting ? "Creating..." : "Create Admin Account"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-white">
                  Admin Sign In
                </h1>
                <p className="mt-1 text-xs text-[#b5a9d0]">
                  Server-verified session required to modify site content.
                </p>
              </div>
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs uppercase tracking-[0.12em] text-[#c6bddc]"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@yourdomain.com"
                  className="mt-1.5 w-full rounded-xl border border-[#a855f7]/30 bg-[#08060f] px-4 py-3 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs uppercase tracking-[0.12em] text-[#c6bddc]"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="mt-1.5 w-full rounded-xl border border-[#a855f7]/30 bg-[#08060f] px-4 py-3 text-sm text-white placeholder-[#6f648a] focus:border-[#e6c687] focus:outline-none"
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-royal-primary w-full rounded-xl py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
              >
                {submitting ? "Verifying..." : "Sign In"}
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-2 text-[11px] text-[#9e94b8]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#a855f7]" />
                All writes are verified server-side via HTTP-only sessions.
              </p>
            </form>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#b5a9d0] hover:text-[#e6c687]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
