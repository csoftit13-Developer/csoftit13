"use client";

import { useEffect, useState } from "react";
import { KeyRound, Shield } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface SecurityData {
  admin: {
    username: string;
    email: string;
    displayName: string;
    lastLoginAt: string | null;
    lastLoginIp: string | null;
  } | null;
  activityLogs: {
    id: string;
    action: string;
    details: string;
    ipAddress: string;
    createdAt: string;
  }[];
  loginAttempts: {
    id: string;
    ipAddress: string;
    identifier: string;
    success: boolean;
    createdAt: string;
  }[];
}

export default function AdminSecurityPage() {
  const [data, setData] = useState<SecurityData | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<SecurityData>("/api/admin/security/logs");
    setData(res);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (newPassword !== confirmPassword) {
      setStatus({ type: "error", text: "New passwords do not match." });
      return;
    }
    try {
      await adminFetch("/api/admin/security/password", {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setStatus({
        type: "success",
        text: "Password updated securely. All older sessions have been invalidated.",
      });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Security & Audit Logs"
        description="Change Master Admin password, inspect active session metadata, login history, and CMS activity logs."
      />
      <AdminStatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handlePasswordChange}
          className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-[#2563EB]" />
            <span>Change Master Admin Password</span>
          </h2>
          <div>
            <label className={labelCls}>Current Password</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>New Strong Password</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Min 12 chars, upper, lower, number, special"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Confirm New Password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputCls}
            />
          </div>
          <button type="submit" className={primaryBtnCls}>
            Update Password
          </button>
        </form>

        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#2563EB]" />
            <span>Session &amp; Security Posture</span>
          </h2>
          {data?.admin && (
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between py-2 border-b border-[#E2E8F0]">
                <dt className="text-[#64748B]">Account</dt>
                <dd className="font-semibold">{data.admin.username}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E2E8F0]">
                <dt className="text-[#64748B]">Last Login</dt>
                <dd className="font-medium">
                  {data.admin.lastLoginAt
                    ? new Date(data.admin.lastLoginAt).toLocaleString()
                    : "Current session"}
                </dd>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E2E8F0]">
                <dt className="text-[#64748B]">Last IP</dt>
                <dd className="font-mono text-xs">{data.admin.lastLoginIp || "-"}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-[#64748B]">Protections Active</dt>
                <dd className="text-xs font-semibold text-[#2563EB]">
                  HttpOnly JWT • CSRF • Rate Limit • Bcrypt
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-3">
          <h3 className="font-display text-base font-bold text-[#0B1F3A]">
            Recent Login Attempts
          </h3>
          <div className="divide-y divide-[#E2E8F0] text-xs">
            {data?.loginAttempts.map((a) => (
              <div key={a.id} className="py-2 flex justify-between gap-2">
                <span>
                  <strong className={a.success ? "text-[#2563EB]" : "text-red-600"}>
                    {a.success ? "SUCCESS" : "FAILED"}
                  </strong>{" "}
                  — {a.identifier} ({a.ipAddress})
                </span>
                <span className="text-[#64748B]">
                  {new Date(a.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-3">
          <h3 className="font-display text-base font-bold text-[#0B1F3A]">
            Activity Audit Log
          </h3>
          <div className="divide-y divide-[#E2E8F0] text-xs">
            {data?.activityLogs.map((l) => (
              <div key={l.id} className="py-2 flex justify-between gap-2">
                <span>
                  <strong className="text-[#2563EB]">{l.action}</strong> — {l.details}
                </span>
                <span className="text-[#64748B] shrink-0">
                  {new Date(l.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
