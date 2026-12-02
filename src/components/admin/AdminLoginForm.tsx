"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ShieldCheck, AlertCircle, ArrowLeft } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center px-4 py-12 text-[#0B1F3A]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <Link href="/" className="inline-block">
            <img
              src="/assets/logos/logo-primary-horizontal.svg"
              alt="CSoft IT Solutions"
              className="h-11 w-auto mx-auto"
            />
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
            <ShieldCheck className="w-4 h-4" />
            <span>Master Admin CMS</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B1F3A]">
            Sign in to CSoft CMS
          </h1>
          <p className="text-sm text-[#64748B]">
            Single Master Admin portal for Balwant Kaur Sundarani
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-7 shadow-card space-y-5"
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-identifier"
              className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
            >
              Username or Email
            </label>
            <input
              id="admin-identifier"
              type="text"
              required
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter admin username or email"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Master Admin password"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <Lock className="w-4 h-4" />
            <span>{loading ? "Signing in..." : "Sign In Securely"}</span>
          </button>

          <p className="text-xs text-center text-[#64748B]">
            Password resets are performed securely inside Security Settings or via CLI (<code className="bg-[#F4F7FA] px-1.5 py-0.5 rounded">npm run admin:reset</code>).
          </p>
        </form>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#2563EB]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
