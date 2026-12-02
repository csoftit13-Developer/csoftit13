import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { getServicesData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { sanitizeSafeUrl } from "@/lib/url";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("services", {
    title: "IT & Software Development Services | CSoft IT Solutions",
    description:
      "Web development, PHP, ASP.NET Core MVC, REST APIs, database solutions, AI & automation, mobile apps, Moodle LMS, website management, and consulting.",
    path: "/services",
  });
}

export default async function ServicesPage() {
  const services = await getServicesData();

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Solutions &amp; Capabilities
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Software, Web &amp; Digital Solutions Services
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            Practical, reliable engineering services tailored for institutions, businesses, and growing digital initiatives — built with clean code, structured databases, and ongoing maintainability.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((svc) => {
            const benefits = Array.isArray(svc.benefits)
              ? (svc.benefits as string[])
              : [];
            const techs = Array.isArray(svc.technologies)
              ? (svc.technologies as string[])
              : [];

            return (
              <article
                key={svc.id}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
              >
                <div>
                  {svc.illustrationUrl && (
                    <div className="aspect-[16/9] bg-[#F4F7FA] border-b border-[#E2E8F0] overflow-hidden">
                      <img
                        src={svc.illustrationUrl}
                        alt={svc.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                        <DynamicIcon name={svc.iconName} className="w-5 h-5" />
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                        {svc.title}
                      </h2>
                    </div>

                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {svc.shortDescription}
                    </p>

                    {benefits.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {benefits.slice(0, 4).map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs text-[#0B1F3A]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {techs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {techs.slice(0, 6).map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-[#F4F7FA] border border-[#E2E8F0] text-[11px] font-semibold text-[#0B1F3A]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-sm font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={sanitizeSafeUrl(svc.ctaUrl, "/contact")}
                    className="px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                  >
                    {svc.ctaLabel || "Inquire"}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
