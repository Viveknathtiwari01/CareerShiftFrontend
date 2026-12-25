import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download, ExternalLink, FileText } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { PageSEO, buildBreadcrumbSchema } from "@/components/seo/PageSEO";
import { PRICING } from "@/config/site";

const HIGHLIGHTS = [
  "AI Career Readiness Overview & overall score",
  "BUILD IT — high-value human capabilities to strengthen",
  "BOT IT — repetitive tasks suited for automation",
  "BLEND IT — areas where AI amplifies your judgment",
  "Curated AI toolkit mapped directly to daily tasks",
  "Prioritized 12-month action roadmap",
];

export default function SampleReportPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-16 text-[#0B1D3A]">
      <PageSEO
        title="Sample AI Career Readiness Report (PDF) — No Signup | CareerShift"
        description="Preview and download a real redacted CareerShift Career Intelligence Report PDF with no signup required. See the BUILD IT, BOT IT, and BLEND IT analysis, AI tools, and roadmap."
        path="/sample-report"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sample Report", path: "/sample-report" },
        ])}
      />

      <PublicHeader />

      <main>
        <section className="border-b border-black/5 bg-gradient-to-b from-[#F3F7FC] to-white py-12 md:py-16">
          <div className="container-page max-w-5xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7C99] shadow-sm">
              <FileText className="h-3.5 w-3.5 text-[#D68822]" />
              Redacted Sample · No Signup Required
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#0B1D3A] sm:text-5xl">
              Sample Career Intelligence Report
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Explore a real, redacted example of the report you receive after completing the
              CareerShift AI Career Readiness Assessment.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/sample-report.pdf"
                download="CareerShift-Sample-Report.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDCF58] px-6 py-3 text-sm font-bold text-[#0B1D3A] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#ebd593]"
              >
                <Download className="h-4 w-4" />
                Download Sample PDF
              </a>
              <a
                href="/sample-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B1D3A]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0B1D3A] transition-colors hover:bg-[#F8FAFC]"
              >
                <ExternalLink className="h-4 w-4" />
                Open PDF in new tab
              </a>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="container-page max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
              {/* Embedded PDF viewer */}
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#F8FAFC] shadow-sm">
                <iframe
                  title="CareerShift redacted sample report PDF"
                  src="/sample-report.pdf"
                  className="h-[680px] w-full sm:h-[780px]"
                />
                <div className="border-t border-black/5 bg-white px-4 py-3 text-center text-xs text-[#475569]">
                  Can&apos;t see the embedded PDF on mobile?{" "}
                  <a
                    href="/sample-report.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B1D3A] underline underline-offset-2"
                  >
                    Open or download the PDF directly
                  </a>
                  .
                </div>
              </div>

              {/* Sidebar summary */}
              <aside className="space-y-6">
                <div className="rounded-2xl border border-black/8 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-[#0B1D3A]">
                    What&apos;s inside the report
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {HIGHLIGHTS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#F2C94C]/60 bg-[#FFFBEB] p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#92400E]">
                    {PRICING.saleName}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#0B1D3A]">
                    Ready for your own report?
                  </h2>
                  <p className="mt-2 text-sm text-[#475569]">
                    Personalized to your exact role and daily tasks.{" "}
                    <strong className="text-[#0B1D3A]">{PRICING.priceFormatted}</strong> one-time
                    (regular {PRICING.regularPriceFormatted}, ends {PRICING.offerEndLabel}).
                  </p>
                  <Link
                    to="/auth"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FDCF58] px-5 py-3 text-sm font-bold text-[#0B1D3A] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#ebd593]"
                  >
                    Get My Report <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/pricing"
                    className="mt-3 block text-center text-xs font-semibold text-[#0B1D3A] underline underline-offset-2 hover:text-[#92400E]"
                  >
                    See Free vs. Paid details
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
