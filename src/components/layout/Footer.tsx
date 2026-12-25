import { Link } from "react-router-dom";
import { Clock, Instagram, Linkedin, ArrowRight } from "lucide-react";
import { PRICING } from "@/config/site";

export function Footer() {
  const columns = [
    {
      heading: "Product",
      links: [
        { label: "How It Works", to: "/#how", external: false },
        { label: "Pricing", to: "/pricing", external: false },
        { label: "Sample Report", to: "/sample-report", external: false },
        { label: "For Teams", to: "/corporate", external: false },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "FAQ", to: "/faq", external: false },
        { label: "Guides & Blog", to: "/blog", external: false },
        { label: "About Us", to: "/about", external: false },
        { label: "Contact Us", to: "/#contact", external: false },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", to: "/privacy", external: false },
        { label: "Terms & Conditions", to: "/terms", external: false },
        { label: "Refund Policy", to: PRICING.refundPolicyPath, external: false },
      ],
    },
  ];

  const socials = [
    {
      Icon: Linkedin,
      href: "https://www.linkedin.com/company/careershift3b/",
      label: "CareerShift on LinkedIn",
      colorClass: "bg-[#0A66C2] text-white hover:opacity-80",
    },
    {
      Icon: Instagram,
      href: "https://www.instagram.com/careershift3b/",
      label: "CareerShift on Instagram",
      colorClass: "bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#C13584] text-white hover:opacity-80",
    },
  ];

  return (
    <footer className="w-full">
      {/* Top Section - Dark Blue */}
      <div className="overflow-hidden bg-[#11213D] py-16 text-white">
        <div className="container-page mx-auto">
          <div className="grid gap-12 lg:grid-cols-3 lg:items-center">
            {/* Left - Headline */}
            <div className="max-w-md">
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Your next chapter
                <br />
                starts with <span className="text-[#FDCF58]">clarity.</span>
              </h2>
              <p className="mt-4 text-[15px] text-white/80">
                {PRICING.saleName}: get your Career Intelligence Report for{" "}
                <strong className="text-[#FDCF58]">{PRICING.priceFormatted}</strong> (regular{" "}
                {PRICING.regularPriceFormatted}, ends {PRICING.offerEndLabel}).
              </p>
            </div>

            {/* Middle - CTA */}
            <div className="flex flex-col items-center justify-center gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDCF58] px-8 py-3.5 text-sm font-bold text-[#0B1D3A] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#ebd593]"
              >
                Get My Report — {PRICING.priceFormatted} <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-1.5 text-[13px] text-white/75">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>One-time report · Takes about 20 minutes</span>
              </div>
            </div>

            {/* Right - Handwritten accent */}
            <div className="flex items-center justify-start lg:justify-end">
              <div className="w-[200px] -rotate-2">
                <p
                  className="text-[32px] leading-tight text-white"
                  style={{ fontFamily: "'Caveat', cursive", fontWeight: 600 }}
                >
                  Same you.
                  <br />
                  A broader
                  <br />
                  tomorrow.
                </p>
                <div className="mt-2 h-1.5 w-24 rounded-full bg-[#FDCF58]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - White */}
      <div className="border-t border-gray-100 bg-white py-12">
        <div className="container-page mx-auto">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr_1fr] lg:items-start">
            {/* Logo and Tagline */}
            <div className="flex flex-col items-start gap-3">
              <Link to="/" aria-label="CareerShift home">
                <img
                  src="/new_logo11.png"
                  alt="CareerShift Logo"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="max-w-xs text-[13px] leading-relaxed text-[#475569]">
                AI Career Readiness Assessment powered by the Build It, Bot It, Blend It framework.
              </p>
            </div>

            {/* Sitemap Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {columns.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                    {col.heading}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.to.startsWith("/#") || link.to.includes("#") ? (
                          <a
                            href={link.to}
                            className="text-[13px] font-medium text-[#475569] transition-colors hover:text-[#0B1D3A]"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            to={link.to}
                            className="text-[13px] font-medium text-[#475569] transition-colors hover:text-[#0B1D3A]"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Socials & Copyright */}
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="flex items-center gap-3">
                {socials.map(({ Icon, href, label, colorClass }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${colorClass} shadow-sm transition-all hover:-translate-y-0.5`}
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <p className="text-[12px] text-[#64748B]">
                © {new Date().getFullYear()} CareerShift · Noorak Ventures FZE LLC.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
