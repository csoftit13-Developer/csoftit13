"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";

export function AdminSetupForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("balwantkaur.sundarani@gsfcuniversity.ac.in");
  const [displayName, setDisplayName] = useState("Balwant Kaur Sundarani");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, displayName, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Setup failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while completing initial setup.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center px-4 py-12 text-[#0B1F3A]">
      <div className="w-full max-w-lg space-y-6">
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
            <span>One-Time Initial Setup</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B1F3A]">
            Create Master Admin Account
          </h1>
          <p className="text-sm text-[#64748B]">
            This setup runs once and permanently locks after the single Master Admin account is created.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-7 shadow-card space-y-4"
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
            <label className="block text-sm font-semibold text-[#0B1F3A] mb-1">
              Master Admin Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. balwant.admin"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0B1F3A] mb-1">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0B1F3A] mb-1">
              Display Name
            </label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0B1F3A] mb-1">
              Strong Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 12 chars, upper, lower, number, special"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0B1F3A] mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{loading ? "Creating Account..." : "Complete Master Admin Setup"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
