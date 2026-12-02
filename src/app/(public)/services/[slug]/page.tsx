import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { getServiceBySlug, getServicesData } from "@/lib/cms";
import { sanitizeSafeUrl } from "@/lib/url";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = await getServiceBySlug(slug);
  if (!svc) return { title: "Service Not Found" };
  return {
    title: `${svc.title} | CSoft IT Solutions`,
    description: svc.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [svc, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getServicesData(),
  ]);
  if (!svc) notFound();

  const benefits = Array.isArray(svc.benefits) ? (svc.benefits as string[]) : [];
  const techs = Array.isArray(svc.technologies) ? (svc.technologies as string[]) : [];
  const related = allServices.filter((s) => s.slug !== svc.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center">
                <DynamicIcon name={svc.iconName} className="w-6 h-6" />
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A]">
                {svc.title}
              </h1>
              <p className="text-lg text-[#64748B] leading-relaxed">
                {svc.shortDescription}
              </p>
              <Link
                href={sanitizeSafeUrl(svc.ctaUrl, "/contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm"
              >
                <span>{svc.ctaLabel || "Request Consultation"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {svc.illustrationUrl && (
              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3 shadow-card">
                  <img
                    src={svc.illustrationUrl}
                    alt={svc.title}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Service Overview
              </h2>
              <p className="text-[#64748B] leading-relaxed whitespace-pre-line">
                {svc.fullDescription}
              </p>
            </div>

            {benefits.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Key Capabilities &amp; Benefits
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {benefits.map((b) => (
                    <div
                      key={b}
                      className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-xl p-4 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-[#0B1F3A]">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            {techs.length > 0 && (
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Technologies &amp; Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {techs.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-semibold text-[#2563EB]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                Discuss Your Requirements
              </h3>
              <p className="text-sm text-[#64748B]">
                Share your goals and scope directly with Balwant Kaur Sundarani for an honest technical recommendation.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold"
              >
                <span>Contact CSoft IT Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14 bg-[#F4F7FA] border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A] mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/services/${r.slug}`}
                  className="bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-2xl p-6 shadow-card space-y-2 transition-all"
                >
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                    {r.title}
                  </h3>
                  <p className="text-sm text-[#64748B]">{r.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
