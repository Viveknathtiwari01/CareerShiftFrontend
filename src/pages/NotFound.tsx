import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { PageSEO } from "@/components/seo/PageSEO";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white pt-16 text-[#0B1D3A]">
      <PageSEO
        title="Page Not Found (404) | CareerShift"
        description="The page you requested could not be found on CareerShift."
        path="/404"
        noIndex
      />

      <PublicHeader />

      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center">
          <p className="font-display text-7xl font-bold text-[#FDCF58]">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B1D3A]">
            Page not found
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            The link you followed may be outdated or moved. Explore one of the main CareerShift
            pages below.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#FDCF58] px-6 py-3 text-sm font-bold text-[#0B1D3A] hover:bg-[#ebd593]"
            >
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-[#0B1D3A]/20 px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#F8FAFC]"
            >
              Pricing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/sample-report"
              className="inline-flex items-center gap-2 rounded-full border border-[#0B1D3A]/20 px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#F8FAFC]"
            >
              Sample Report
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
