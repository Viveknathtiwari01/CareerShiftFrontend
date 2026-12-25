import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, FileText, X } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { PageSEO, buildBreadcrumbSchema } from "@/components/seo/PageSEO";
import { PRICING } from "@/config/site";

interface GuidePost {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

const GUIDES: GuidePost[] = [
  {
    id: "3b-framework",
    tag: "Framework",
    readTime: "4 min read",
    title: "Build It, Bot It, Blend It: A Practical Framework for AI Career Readiness",
    summary:
      "Stop asking whether AI will replace your job title. Start sorting your weekly tasks into three clear buckets so you focus energy where it compounds.",
    sections: [
      {
        heading: "Why job titles hide your real AI exposure",
        body: "Two professionals with the same title can spend their weeks on completely different work. AI affects tasks, not titles. Assessing readiness means looking closely at what you actually do each week.",
      },
      {
        heading: "The three buckets",
        body: "BUILD IT covers uniquely human capabilities — judgment, leadership, relationship trust, and accountability — worth deepening. BOT IT covers repetitive, rule-based tasks ready for automation. BLEND IT covers complex work where pairing your expertise with AI multiplies quality and speed.",
      },
      {
        heading: "Turn clarity into your next 90 days",
        body: "Pick one BOT IT workflow to automate this month, one BLEND IT workflow to pilot with a vetted AI tool, and one BUILD IT skill to deliberately strengthen.",
      },
    ],
  },
  {
    id: "weekly-task-audit",
    tag: "Guide",
    readTime: "5 min read",
    title: "How to Audit Your Weekly Work Tasks for AI Opportunities",
    summary:
      "A 15-minute method to map your recurring work, spot silent time drains, and pick the highest-leverage AI tools for your actual role.",
    sections: [
      {
        heading: "List recurring tasks honestly",
        body: "Write down 8–12 recurring tasks from the past two weeks along with approximate weekly hours. Avoid vague labels like 'strategy' — break them into concrete actions like 'prepare monthly board deck variance summary.'",
      },
      {
        heading: "Score repetition vs. judgment",
        body: "Tasks that are high-repetition and low-ambiguity belong in BOT IT. Tasks requiring context synthesis, drafting, or analysis belong in BLEND IT. High-trust decisions and stakeholder alignment stay in BUILD IT.",
      },
      {
        heading: "Match tools to tasks, not hype",
        body: "Most professionals waste money buying popular AI tools before defining the task. Anchor every tool trial to one specific task and measure hours saved over two weeks.",
      },
    ],
  },
  {
    id: "ai-performance-review",
    tag: "Career Strategy",
    readTime: "4 min read",
    title: "Turning AI Task Clarity Into Leverage in Performance Reviews",
    summary:
      "How to use a structured role analysis to lead proactive development conversations with your manager instead of reacting to change.",
    sections: [
      {
        heading: "Shift from anxiety to evidence",
        body: "Managers value employees who bring structured thinking to how roles are evolving. Arriving with a clear map of your tasks and efficiency opportunities positions you as a forward-looking leader.",
      },
      {
        heading: "Ask three sharp questions",
        body: "Which repetitive deliverables should we streamline first? Where would higher-quality AI-assisted analysis improve team decisions? Which human capabilities matter most for my next level?",
      },
      {
        heading: "Document your baseline",
        body: "Track hours spent before and after adopting a new workflow. Quantified time saved turns AI fluency into a concrete achievement on your next review or resume.",
      },
    ],
  },
];

export default function BlogPage() {
  const [selected, setSelected] = useState<GuidePost | null>(null);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-16 text-[#0B1D3A]">
      <PageSEO
        title="Guides & Blog — AI Career Readiness Insights | CareerShift"
        description="Practical guides on AI Career Readiness, the Build It / Bot It / Blend It framework, auditing your weekly tasks, and preparing your career for the AI era."
        path="/blog"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides & Blog", path: "/blog" },
        ])}
      />

      <PublicHeader />

      <main>
        <section className="border-b border-black/5 bg-gradient-to-b from-[#F3F7FC] to-white py-12 md:py-16">
          <div className="container-page max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7C99] shadow-sm">
              <BookOpen className="h-3.5 w-3.5 text-[#D68822]" />
              Guides &amp; Insights
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B1D3A] sm:text-5xl">
              Practical playbooks for the AI-shaped career
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              No hype, no jargon — actionable frameworks to evaluate your role, choose better AI
              tools, and build lasting human advantage.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-page max-w-5xl">
            <div className="grid gap-6 md:grid-cols-3">
              {GUIDES.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col rounded-3xl border border-black/8 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#FFFBEB] px-3 py-1 font-bold uppercase tracking-wider text-[#92400E]">
                      {post.tag}
                    </span>
                    <span className="flex items-center gap-1 text-[#64748B]">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0B1D3A]">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569]">
                    {post.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(post)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1D3A] transition-colors hover:text-[#D68822]"
                  >
                    Read guide <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>

            {/* Free lead magnet banner */}
            <div className="mt-14 rounded-3xl border border-[#F2C94C]/60 bg-[#FFFBEB] p-8 md:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#92400E]">
                    <FileText className="h-3.5 w-3.5" />
                    Free · No Signup Required
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1D3A]">
                    Want to see what a completed assessment looks like?
                  </h2>
                  <p className="mt-2 text-sm text-[#475569]">
                    Download our redacted Career Intelligence Report PDF free — or run your own
                    during our {PRICING.saleName} for {PRICING.priceFormatted} (ends{" "}
                    {PRICING.offerEndLabel}).
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link
                    to="/sample-report"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FDCF58] px-6 py-3 text-sm font-bold text-[#0B1D3A] shadow-sm hover:bg-[#ebd593]"
                  >
                    Download Sample PDF <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#0B1D3A]/50 p-0 sm:items-center sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          <div
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/8 px-6 py-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#92400E]">
                  {selected.tag} · {selected.readTime}
                </p>
                <h2
                  id="guide-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#0B1D3A]"
                >
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close guide"
                onClick={() => setSelected(null)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 text-[#0B1D3A] hover:bg-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-5 overflow-y-auto px-6 py-6">
              {selected.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-display text-lg font-bold text-[#0B1D3A]">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{section.body}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-[#F2C94C]/50 bg-[#FFFBEB] p-5">
                <p className="text-sm font-medium text-[#0B1D3A]">
                  Ready to map your own role? Get your personalized report for{" "}
                  <strong>{PRICING.priceFormatted}</strong> ({PRICING.saleName}, ends{" "}
                  {PRICING.offerEndLabel}).
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link
                    to="/auth"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FDCF58] px-5 py-2.5 text-xs font-bold text-[#0B1D3A] hover:bg-[#ebd593]"
                  >
                    Start my assessment <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/sample-report"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1D3A]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#F8FAFC]"
                  >
                    View sample report
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
