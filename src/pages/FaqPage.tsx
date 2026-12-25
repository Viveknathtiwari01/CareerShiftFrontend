import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import {
  PageSEO,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/seo/PageSEO";
import { FAQS } from "@/data/faqs";
import { PRICING } from "@/config/site";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-16 text-[#0B1D3A]">
      <PageSEO
        title="FAQ — AI Career Readiness Assessment Questions | CareerShift"
        description={`Answers about CareerShift: how the assessment works, Free vs Paid scope, ${PRICING.priceFormatted} ${PRICING.saleName} pricing, refund policy, data privacy, and team programs.`}
        path="/faq"
        jsonLd={[
          buildFaqSchema(FAQS),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <PublicHeader />

      <main>
        <section className="border-b border-black/5 bg-gradient-to-b from-[#F3F7FC] to-white py-12 md:py-16">
          <div className="container-page max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7C99] shadow-sm">
              <HelpCircle className="h-3.5 w-3.5 text-[#D68822]" />
              Frequently Asked Questions
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B1D3A] sm:text-5xl">
              Questions about CareerShift?
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Clear answers on how the AI Career Readiness Assessment works, what is free vs. paid,
              taxes, refunds, and privacy.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-page max-w-3xl">
            <div className="divide-y divide-black/8 overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm">
              {FAQS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.q} className="px-6 sm:px-8">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-base font-semibold text-[#0B1D3A] sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#475569] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid overflow-hidden transition-all ${
                        isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-h-0 space-y-3 text-sm leading-relaxed text-[#475569]">
                        {item.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-3xl border border-[#F2C94C]/50 bg-[#FFFBEB] p-8 text-center">
              <h2 className="font-display text-xl font-bold text-[#0B1D3A]">
                Still deciding? See a real report first.
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#475569]">
                Download our redacted sample PDF with no signup — or get your own report during our{" "}
                {PRICING.saleName} for {PRICING.priceFormatted} (ends {PRICING.offerEndLabel}).
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/sample-report"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B1D3A]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#F8FAFC]"
                >
                  View sample report
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FDCF58] px-6 py-3 text-sm font-bold text-[#0B1D3A] hover:bg-[#ebd593]"
                >
                  See pricing <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
