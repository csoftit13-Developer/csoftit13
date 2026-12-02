"use client";

import { useState, useRef } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm({ services }: { services: string[] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [serviceInterested, setServiceInterested] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const formStartedAt = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          serviceInterested,
          message,
          website,
          formStartedAt: formStartedAt.current,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to send your message. Please verify your inputs.",
        });
      } else {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Thank you for reaching out. Your enquiry has been received and recorded securely.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setServiceInterested("");
        setMessage("");
        formStartedAt.current = Date.now();
      }
    } catch {
      setStatus({
        type: "error",
        text: "A network error occurred. Please try again shortly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-card space-y-5"
      noValidate
    >
      {/* Honeypot trap hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status && (
        <div
          role="alert"
          className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
            status.type === "success"
              ? "bg-[#EFF6FF] border-[#BFDBFE] text-[#0B1F3A]"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          )}
          <p>{status.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
          >
            Full Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] placeholder-[#64748B]/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
          >
            Email Address <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organization.com"
            className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] placeholder-[#64748B]/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
          >
            Phone Number <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] placeholder-[#64748B]/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
          >
            Service Interested In
          </label>
          <select
            id="contact-service"
            value={serviceInterested}
            onChange={(e) => setServiceInterested(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
          >
            <option value="">Select a service (optional)</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
        >
          Subject <span className="text-[#2563EB]">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can CSoft IT Solutions help?"
          className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] placeholder-[#64748B]/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
        >
          Project or Support Details <span className="text-[#2563EB]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your website, software system, database, AI, LMS, or maintenance requirements..."
          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] placeholder-[#64748B]/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-all"
      >
        <Send className="w-4 h-4" />
        <span>{submitting ? "Sending Enquiry..." : "Send Enquiry"}</span>
      </button>
    </form>
  );
}
