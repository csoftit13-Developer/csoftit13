import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { getWebsiteManagementData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("website-management", {
    title: "Website Management & Technical Support | CSoft IT Solutions",
    description:
      "Ongoing website updates, CMS management, security maintenance, database backups, and technical support for institutions and organizations.",
    path: "/website-management",
  });
}

export default async function WebsiteManagementPage() {
  const wm = await getWebsiteManagementData();

  const processSteps = Array.isArray(wm?.processSteps)
    ? (wm.processSteps as { title: string; description: string }[])
    : [];
  const supportFeatures = Array.isArray(wm?.supportFeatures)
    ? (wm.supportFeatures as string[])
    : [];
  const workflow = Array.isArray(wm?.maintenanceWorkflow)
    ? (wm.maintenanceWorkflow as { phase: string; detail: string }[])
    : [];
  const faqs = Array.isArray(wm?.faqs)
    ? (wm.faqs as { question: string; answer: string }[])
    : [];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
              <ShieldCheck className="w-4 h-4" />
              <span>Managed Website Care</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A]">
              {wm?.heroTitle || "Website Management & Ongoing Technical Care"}
            </h1>
            <p className="text-lg text-[#64748B] leading-relaxed">
              {wm?.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm"
              >
                <span>Request Website Management</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#E2E8F0] text-[#0B1F3A] text-sm font-semibold"
              >
                <span>View All Services</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3 shadow-card">
              <img
                src="/assets/illustrations/website-management.svg"
                alt="Website Management and Security Care"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            {wm?.overviewTitle}
          </h2>
          <p className="text-[#64748B] leading-relaxed text-base">
            {wm?.overviewBody}
          </p>
        </div>
      </section>

      {/* Management Process */}
      <section className="py-16 bg-[#F4F7FA] border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-8">
            Management Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.title}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-2.5"
              >
                <h3 className="font-display text-lg font-bold text-[#2563EB]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-8">
            Included Support &amp; Administration Capabilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {supportFeatures.map((feat) => (
              <div
                key={feat}
                className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-xl p-4 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-[#0B1F3A]">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Workflow */}
      <section className="py-16 bg-[#EFF6FF] border-y border-[#DBEAFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mb-8 flex items-center gap-2.5">
            <Wrench className="w-6 h-6 text-[#2563EB]" />
            <span>Maintenance Workflow</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflow.map((w, idx) => (
              <div
                key={w.phase}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-2"
              >
                <span className="text-xs font-bold text-[#2563EB]">
                  PHASE 0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  {w.phase}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & CTA */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {faqs.length > 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 space-y-2"
                  >
                    <h3 className="font-display text-base font-bold text-[#0B1F3A]">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                {wm?.ctaTitle}
              </h2>
              <p className="text-sm text-[#64748B]">{wm?.ctaSubtitle}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shrink-0"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
