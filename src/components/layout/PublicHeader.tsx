import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { scrollToSection } from "@/lib/scroll-to-section";

type NavItem =
  | { label: string; to: string; type: "route" }
  | { label: string; sectionId: string; href: string; type: "anchor" };

const PUBLIC_NAV_LINKS: NavItem[] = [
  { label: "How It Works", sectionId: "how", href: "/#how", type: "anchor" },
  { label: "Sample Report", to: "/sample-report", type: "route" },
  { label: "Pricing", to: "/pricing", type: "route" },
  { label: "For Teams", to: "/corporate", type: "route" },
  { label: "FAQ", to: "/faq", type: "route" },
  { label: "About", to: "/about", type: "route" },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
    if (isHome) {
      e.preventDefault();
      scrollToSection(sectionId);
    }
    setOpen(false);
  }

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/5 bg-white">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" aria-label="CareerShift home">
          <img src="/new_logo11.png" alt="CareerShift Logo" className="h-14 object-contain" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {PUBLIC_NAV_LINKS.map((item) => {
            if (item.type === "anchor") {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.sectionId)}
                  className="text-sm font-medium text-black/80 transition-colors hover:text-[#0B1D3A]"
                >
                  {item.label}
                </a>
              );
            }

            const active = pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`text-sm transition-colors hover:text-[#0B1D3A] ${
                  active ? "font-semibold text-[#0B1D3A]" : "font-medium text-black/80"
                }`}
              >
                {item.label}
                {active && (
                  <span className="mx-auto mt-0.5 block h-[2.5px] w-5 rounded-full bg-[#FDCF58]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link to="/auth" className="text-sm font-semibold text-black/80 hover:text-[#0B1D3A]">
            Log in
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FDCF58] px-5 py-2.5 text-sm font-semibold text-[#0B1D3A] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#ebd593]"
          >
            Get My Report
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 text-black lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <nav aria-label="Mobile navigation" className="container-page flex flex-col gap-1 py-3">
            {PUBLIC_NAV_LINKS.map((item) =>
              item.type === "anchor" ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.sectionId)}
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-black/80 hover:bg-black/5 hover:text-[#0B1D3A]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-2 text-left text-sm hover:bg-black/5 hover:text-[#0B1D3A] ${
                    pathname === item.to ? "font-semibold text-[#0B1D3A] bg-[#FFFBEB]" : "font-medium text-black/80"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="mt-2 flex gap-2 px-1">
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-black/10 px-4 py-2 text-center text-sm font-medium text-[#0B1D3A]"
              >
                Log in
              </Link>
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-xl bg-[#FDCF58] px-4 py-2 text-center text-sm font-semibold text-[#0B1D3A] shadow-sm transition-colors hover:bg-[#ebd593]"
              >
                Get My Report
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
