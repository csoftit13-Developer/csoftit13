import { Mail, Linkedin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { getServicesData, getWebsiteSettings } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { sanitizeSafeUrl } from "@/lib/url";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("contact", {
    title: "Contact CSoft IT Solutions | Balwant Kaur Sundarani",
    description:
      "Get in touch with Balwant Kaur Sundarani for software development, web applications, database solutions, AI integration, Moodle LMS, or website management.",
    path: "/contact",
  });
}

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getWebsiteSettings(),
    getServicesData(),
  ]);

  const email =
    settings?.contactEmail || "balwantkaur.sundarani@gsfcuniversity.ac.in";
  const linkedin =
    settings?.linkedinUrl || "https://www.linkedin.com/in/balwantkaursundarani/";

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Get in Touch
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Contact CSoft IT Solutions
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            Reach out directly to discuss custom web development, ASP.NET or PHP software systems, database engineering, AI workflows, LMS implementation, or ongoing website management.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                  Direct Contact Details
                </h2>
                <p className="text-sm text-[#64748B] mt-1">
                  Balwant Kaur Sundarani — Founder &amp; Lead Developer, CSoft IT Solutions
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Professional Email
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A] break-all mt-0.5">
                      {email}
                    </p>
                  </div>
                </a>

                <a
                  href={sanitizeSafeUrl(linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      LinkedIn Profile
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A] inline-flex items-center gap-1 mt-0.5">
                      <span>linkedin.com/in/balwantkaursundarani</span>
                      <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
                    </p>
                  </div>
                </a>
              </div>

              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 flex items-start gap-3 text-xs text-[#0B1F3A]">
                <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span>
                  Enquiries submitted through this form are validated, spam-filtered, and securely stored in the CSoft IT Solutions CMS for direct review.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm services={services.map((s) => s.title)} />
          </div>
        </div>
      </section>
    </div>
  );
}
