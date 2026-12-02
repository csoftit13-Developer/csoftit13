import { Award, Calendar, Download, FileCheck2, Info } from "lucide-react";
import { getCertificatesData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { sanitizeSafeUrl } from "@/lib/url";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("recognition", {
    title: "Recognition & Certificates | CSoft IT Solutions",
    description:
      "Certificates and professional appreciation including the Certificate of Appreciation for LearningPlex LMS Development & Launch at GSFC University.",
    path: "/recognition",
  });
}

export default async function RecognitionPage() {
  const certificates = await getCertificatesData();

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Recognition &amp; Appreciation
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Recognition &amp; Certificates
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            Verified appreciation, institutional recognition, and certificates managed through the CSoft IT Solutions CMS.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {certificates.length === 0 ? (
            <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-10 text-center text-[#64748B]">
              No published certificates are currently displayed.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8">
              {certificates.map((cert) => (
                <article
                  key={cert.id}
                  className="bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-6 bg-[#F4F7FA] border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-6 flex items-center justify-center">
                    <img
                      src={
                        cert.imageUrl ||
                        "/assets/certificates/learningplex-certificate-placeholder.svg"
                      }
                      alt={cert.title}
                      className="w-full h-auto rounded-xl border border-[#E2E8F0] bg-white"
                    />
                  </div>
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
                          <Award className="w-3.5 h-3.5" />
                          {cert.issuer}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          {cert.issueDate}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                        {cert.title}
                      </h2>

                      <p className="text-[#64748B] leading-relaxed">
                        {cert.description}
                      </p>

                      {cert.isPlaceholder ? (
                        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 flex items-start gap-3 text-xs text-[#0B1F3A]">
                          <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>
                            <strong>Placeholder Notice:</strong> A clearly labeled placeholder is displayed until the website owner uploads the authentic scanned certificate via the Master Admin CMS.
                          </span>
                        </div>
                      ) : (
                        <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-xl p-4 flex items-center gap-2.5 text-xs font-semibold text-[#0B1F3A]">
                          <FileCheck2 className="w-4 h-4 text-[#2563EB]" />
                          <span>Authentic Certificate Document Uploaded</span>
                        </div>
                      )}
                    </div>

                    {!cert.isPlaceholder && cert.fileUrl && (
                      <div>
                        <a
                          href={sanitizeSafeUrl(cert.fileUrl)}
                          download
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download Certificate</span>
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
