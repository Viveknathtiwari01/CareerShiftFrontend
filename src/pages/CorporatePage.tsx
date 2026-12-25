import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Building2, CheckCircle2, Layers, Users } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { PageSEO, buildBreadcrumbSchema } from "@/components/seo/PageSEO";

const PROGRAMS = [
  {
    icon: Users,
    title: "Team Readiness Cohorts",
    body: "Structured AI Career Readiness Assessments for functional teams (5–50+ people) to map which tasks can be automated, amplified, or protected as human strengths.",
  },
  {
    icon: Layers,
    title: "Role & Competency Mapping",
    body: "Translate job descriptions and daily workflows into the BUILD IT, BOT IT, and BLEND IT lens so L&D budgets focus on real skill gaps.",
  },
  {
    icon: BarChart3,
    title: "Workshops & Action Sprints",
    body: "Practical facilitated workshops that move teams from AI anxiety to immediate workflow adoption using relevant, vetted tools.",
  },
];

const OUTCOMES = [
  "Clear task-level view of automation and augmentation potential",
  "Shared language (Build / Bot / Blend) across managers and teams",
  "Role-specific AI tool shortlists aligned to actual work",
  "Individualized development plans that support performance reviews",
];

export default function CorporatePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-16 text-[#0B1D3A]">
      <PageSEO
        title="CareerShift for Teams & Organizations — AI Workforce Readiness"
        description="Equip teams and organizations with structured AI workforce readiness assessments, Build/Bot/Blend role mapping, and practical workshops."
        path="/corporate"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "For Teams", path: "/corporate" },
        ])}
      />

      <PublicHeader />

      <main>
        <section className="border-b border-black/5 bg-[#0B1D3A] py-16 text-white md:py-24">
          <div className="container-page max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FDCF58]">
              <Building2 className="h-3.5 w-3.5" />
              For Teams &amp; Organizations
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Build an <span className="text-[#FDCF58]">AI-ready workforce</span> starting from
              actual work
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Most corporate AI rollouts stall because they focus on tools instead of tasks.
              CareerShift helps your teams see exactly what to Build, Bot, and Blend — then turn
              clarity into action.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDCF58] px-7 py-3.5 text-sm font-bold text-[#0B1D3A] shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#ebd593]"
              >
                Request a team briefing <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/sample-report"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View sample report
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container-page max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              {PROGRAMS.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-3xl border border-black/8 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FFFBEB] text-[#D68822]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-[#0B1D3A]">{title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{body}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-3xl border border-black/8 bg-[#F3F7FC] p-8 md:p-10">
              <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0B1D3A] sm:text-3xl">
                    Designed for real business decisions — not hype
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    CareerShift supports leadership, HR, and L&amp;D teams in structuring practical
                    AI adoption conversations grounded in day-to-day workflows. As stated in our{" "}
                    <Link to="/terms" className="font-semibold text-[#0B1D3A] underline underline-offset-2">
                      Terms &amp; Conditions
                    </Link>
                    , reports are development guidance and should not be used as the sole basis for
                    hiring, termination, or promotion decisions.
                  </p>
                </div>
                <ul className="space-y-3">
                  {OUTCOMES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1D3A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
