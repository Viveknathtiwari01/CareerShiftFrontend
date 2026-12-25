import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, FileText, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import {
  PageSEO,
  buildBreadcrumbSchema,
  buildProductOfferSchema,
} from "@/components/seo/PageSEO";
import { PRICING } from "@/config/site";

export default function PricingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-16 text-[#0B1D3A]">
      <PageSEO
        title={`Pricing — ${PRICING.priceFormatted} ${PRICING.saleName} | CareerShift`}
        description={`One-time ${PRICING.priceFormatted} AI Career Readiness Assessment & Career Intelligence Report (${PRICING.saleName}, regular ${PRICING.regularPriceFormatted}, ends ${PRICING.offerEndLabel}). Clear Free vs Paid scope, taxes, and refund policy.`}
        path="/pricing"
        jsonLd={[
          buildProductOfferSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
        ]}
      />

      <PublicHeader />

      <main>
        {/* Hero */}
        <section className="border-b border-black/5 bg-gradient-to-b from-[#FFFAF0] to-white py-14 md:py-20">
          <div className="container-page max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F2C94C]/60 bg-[#FFFBEB] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#92400E]">
              <Sparkles className="h-3.5 w-3.5" />
              {PRICING.saleName} · Ends {PRICING.offerEndLabel}
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#0B1D3A] sm:text-5xl">
              Simple, transparent pricing for your{" "}
              <span className="text-[#D68822]">AI Career Readiness Report</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              One-time purchase. No subscription, no hidden tiers, and full clarity on what is free
              vs. what unlocks after payment.
            </p>
          </div>
        </section>

        {/* Main Pricing Card */}
        <section className="py-12 md:py-16">
          <div className="container-page max-w-5xl">
            <div className="mx-auto max-w-[560px] rounded-3xl border border-[#F2C94C]/60 bg-[#FFFBEB] px-7 py-10 text-center shadow-[0_12px_36px_rgba(242,201,76,0.16)] sm:px-12">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#92400E]">
                {PRICING.saleName}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1D3A]">
                Career Intelligence Report
              </h2>
              <p className="mt-1 text-sm text-[#475569]">One-time payment · No subscription</p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <span className="relative inline-flex items-center px-0.5">
                  <span className="text-2xl font-medium leading-none text-[#64748B]">
                    {PRICING.regularPriceFormatted}
                  </span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-[-2px] right-[-2px] top-1/2 h-[2.5px] -translate-y-1/2 rotate-[-14deg] rounded-full bg-[#E11D48]"
                  />
                </span>
                <span className="font-display text-5xl font-bold leading-none tracking-tight text-[#0B1D3A]">
                  ${PRICING.price}{" "}
                  <span className="text-lg font-semibold tracking-normal text-[#475569]">
                    {PRICING.currency}
                  </span>
                </span>
                <span className="inline-flex items-center rounded-full bg-[#FDCF58] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0B1D3A]">
                  {PRICING.discountBadge}
                </span>
              </div>

              <p className="mt-3 text-sm font-medium text-[#92400E]">
                Limited-time offer ends {PRICING.offerEndLabel} (save {PRICING.savingsFormatted})
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDCF58] px-7 py-3.5 text-sm font-bold text-[#0B1D3A] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#ebd593]"
                >
                  Get My Report — {PRICING.priceFormatted}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/sample-report"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B1D3A]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1D3A] transition-colors hover:bg-[#F8FAFC]"
                >
                  <FileText className="h-4 w-4" />
                  View sample report
                </Link>
              </div>

              <div className="mt-6 space-y-2 border-t border-[#F2C94C]/40 pt-5 text-xs leading-relaxed text-[#475569]">
                <p className="flex items-center justify-center gap-1.5 font-medium text-[#0B1D3A]">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  Secure payment in {PRICING.currency} via Stripe Checkout.
                </p>
                <p>{PRICING.taxNote}</p>
                <p>
                  {PRICING.refundSummary}{" "}
                  <Link
                    to={PRICING.refundPolicyPath}
                    className="font-semibold text-[#0B1D3A] underline underline-offset-2 hover:text-[#92400E]"
                  >
                    Read Refund Policy (Terms §18)
                  </Link>
                </p>
              </div>
            </div>

            {/* Free vs Paid Breakdown */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-black/8 bg-[#F8FAFC] p-8">
                <span className="inline-flex rounded-full bg-[#E2E8F0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#334155]">
                  Free before payment
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#0B1D3A]">$0 USD</h2>
                <p className="mt-1 text-sm text-[#475569]">Explore and set up before you decide.</p>
                <ul className="mt-6 space-y-3">
                  {PRICING.freeScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#0B1D3A]/15 bg-white p-8 shadow-sm">
                <span className="inline-flex rounded-full bg-[#FDCF58] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B1D3A]">
                  Unlocks after payment
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#0B1D3A]">
                  {PRICING.priceFormatted}{" "}
                  <span className="text-sm font-medium text-[#64748B]">one-time</span>
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Regular {PRICING.regularPriceFormatted} · Offer ends {PRICING.offerEndLabel}.
                </p>
                <ul className="mt-6 space-y-3">
                  {PRICING.paidScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B1D3A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* When Payment Is Taken */}
            <div className="mt-10 rounded-2xl border border-black/8 bg-[#F3F7FC] p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl">
                  <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#0B1D3A]">
                    <Clock className="h-5 w-5 text-[#D68822]" />
                    When is payment taken?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {PRICING.billingNote} You will always see the exact {PRICING.priceFormatted}{" "}
                    amount on Stripe Checkout before entering card details.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-black/5 bg-white px-4 py-3 text-xs font-medium text-[#334155]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  No hidden renewals
                </div>
              </div>
            </div>

            {/* Footer links */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm">
              <Link to="/faq" className="font-semibold text-[#0B1D3A] underline underline-offset-4 hover:text-[#D68822]">
                Have questions? Read the FAQ
              </Link>
              <Link to="/corporate" className="font-semibold text-[#0B1D3A] underline underline-offset-4 hover:text-[#D68822]">
                Buying for a team? See For Teams
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
