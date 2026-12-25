import { PRICING } from "@/config/site";

export interface FaqEntry {
  q: string;
  /** Plain-text answer used for JSON-LD structured data */
  plain: string;
  /** Safe formatted HTML paragraphs for UI display */
  paragraphs: string[];
}

export const FAQS: FaqEntry[] = [
  {
    q: "What is CareerShift?",
    plain:
      "CareerShift is an AI Career Readiness Assessment platform. It analyzes your specific role, competencies, and daily tasks, then delivers a structured Career Intelligence Report showing what to Build (human skills), Bot (automate), and Blend (augment with AI), plus relevant tools and a 12-month action plan.",
    paragraphs: [
      "CareerShift is an AI Career Readiness Assessment platform. It analyzes your specific role and tasks, then delivers a structured report with your task-routing breakdown (Build It, Bot It, Blend It), curated AI tools, and a 12-month upskill roadmap grounded in real competency frameworks — not generic advice.",
      "You can auto-generate tasks based on your role title or enter your own, and you have full control to edit, refine, or rewrite each task so recommendations match what you actually do.",
    ],
  },
  {
    q: "What is free vs. what do I pay for?",
    plain: `Creating an account, setting up your profile and primary role, previewing the assessment flow, and downloading the sample report are free. The one-time ${PRICING.priceFormatted} payment (${PRICING.saleName}, regular price ${PRICING.regularPriceFormatted}, ends ${PRICING.offerEndLabel}) unlocks your full competency map, 3B task analysis, curated AI toolkit, PDF Career Intelligence Report, and up to 3 report generations for that role. Payment is only taken at Stripe Checkout when you choose to unlock the full assessment.`,
    paragraphs: [
      "Free: create your account, set up your profile and primary role, preview the assessment structure, and view or download our redacted sample report without signing up.",
      `Paid (${PRICING.priceFormatted} one-time during our ${PRICING.saleName}, regular ${PRICING.regularPriceFormatted}, valid until ${PRICING.offerEndLabel}): unlocks your complete competency map, task-by-task BUILD IT / BOT IT / BLEND IT analysis, curated AI tool recommendations, your downloadable PDF Career Intelligence Report, and up to 3 report generations for that same job role.`,
      "Payment is taken only when you click through to Stripe Checkout to unlock the full assessment. There is no subscription and no auto-renewal.",
    ],
  },
  {
    q: "How much does the report cost and are there taxes or refunds?",
    plain: `During our ${PRICING.saleName} (ending ${PRICING.offerEndLabel}), the Career Intelligence Report is ${PRICING.priceFormatted} one-time (regular price ${PRICING.regularPriceFormatted}, ${PRICING.discountBadge}). ${PRICING.taxNote} Because this is a personalized digital report using AI processing once started, purchases are non-refundable once the assessment or report generation begins (see Terms & Conditions Section 18).`,
    paragraphs: [
      `During our ${PRICING.saleName} (ending ${PRICING.offerEndLabel}), the complete Career Intelligence Report is ${PRICING.priceFormatted} one-time (regular price ${PRICING.regularPriceFormatted} — ${PRICING.discountBadge}).`,
      `${PRICING.taxNote} No hidden fees, subscriptions, or renewal charges.`,
      "Refund policy: because your report is a personalized digital product that consumes AI processing resources once started, all purchases are final and non-refundable once access begins. See Section 18 (No-Refund Policy) of our Terms & Conditions for full details and technical-issue support.",
    ],
  },
  {
    q: "How is CareerShift different from a generic AI chatbot?",
    plain:
      "CareerShift isn't a chatbot guessing at your job from a prompt. It anchors your assessment to structured competency, skill, and task frameworks, maps your actual daily work into Build, Bot, and Blend opportunities, and delivers a scored report and 12-month roadmap.",
    paragraphs: [
      "CareerShift isn't a chatbot, and it's not an LLM guessing at your job from a single prompt. It is built on a structured competency engine grounded in globally accepted skills and performance frameworks used to map workforce capability.",
      "You don't get a chat thread. You get a structured score, a task-routing breakdown (Build It, Bot It, Blend It), curated AI tools, and a 12-month roadmap tied to how talent is actually measured and developed.",
    ],
  },
  {
    q: "Who is CareerShift built for?",
    plain:
      "Working professionals — especially mid-level and senior professionals with 5–20 years of experience in marketing, consulting, HR, finance, operations, product, and leadership — who want clarity on how AI changes their actual day-to-day role.",
    paragraphs: [
      "Mid-level and senior professionals with 5–20 years of experience — marketers, consultants, HR, finance, ops, product, and executives. If you have a defined role with real tasks to analyze, CareerShift can map it.",
    ],
  },
  {
    q: "How long does the assessment take?",
    plain:
      "About 12–20 minutes. Progress autosaves so you can pause and resume anytime, and your report generates shortly after you submit.",
    paragraphs: [
      "12–20 minutes. Progress autosaves, so you can pause and resume anytime.",
      "Most people finish in one sitting because the questions are tied to your actual tasks rather than abstract personality quizzes. When you finish, your report generates shortly after submission.",
    ],
  },
  {
    q: "What if my role is niche or uncommon?",
    plain:
      "The assessment adapts to your exact inputs. You can auto-generate tasks from your role title, add your own from scratch, or mix both, and edit every task description before analysis.",
    paragraphs: [
      "The assessment adapts to your inputs. Even if your title is uncommon, CareerShift maps your actual tasks against structured competency frameworks.",
      "You can auto-generate a task list, type your own from scratch, or mix both — and edit the final wording of every task for sharper tool recommendations.",
    ],
  },
  {
    q: "Can my team or company use CareerShift?",
    plain:
      "Yes. CareerShift supports teams and organizations with tailored AI workforce readiness programs, role benchmarking, and practical workshops. Visit the For Teams (/corporate) page or contact us to discuss a cohort.",
    paragraphs: [
      "Yes. For teams and organizations, we offer tailored AI workforce readiness assessments, workshops, and capability programs built around the Build It, Bot It, Blend It framework.",
      "Visit our For Teams page or send us a message through Contact Us to discuss cohort pricing and workshops.",
    ],
  },
  {
    q: "Is my data private?",
    plain:
      "Yes. Your data is encrypted in transit and handled according to our Privacy Policy. We do not sell your personal information.",
    paragraphs: [
      "Yes. We do not sell your personal information and we take technical and organizational measures to protect your data. See our Privacy Policy for full details on how information, CVs, and AI processing are handled.",
    ],
  },
  {
    q: "Can I share my report with my manager?",
    plain:
      "Yes. You can download your CareerShift PDF report and use it as a practical starting point for development conversations, performance reviews, and AI adoption planning with your manager.",
    paragraphs: [
      "Yes. Your CareerShift PDF report is a practical starting point for career and development conversations with your manager — covering which human skills to build, which repetitive tasks can be automated, and where AI can amplify your work.",
      "You decide whether and with whom to share your report.",
    ],
  },
  {
    q: "Who built CareerShift?",
    plain:
      "CareerShift is operated by Noorak Ventures FZE LLC (United Arab Emirates), built to give professionals a clear, structured way to understand how AI impacts their actual work and decide what to build next.",
    paragraphs: [
      "CareerShift is operated by Noorak Ventures FZE LLC (United Arab Emirates).",
      "It was built around a simple belief: people shouldn't have to wait for their employer, industry, or job market to tell them their role has changed. CareerShift gives you a structured way to evaluate your work and make deliberate decisions about what to build next.",
    ],
  },
  {
    q: "Why did we build CareerShift?",
    plain:
      "Most AI advice is either too academic to act on or too sensational to trust. CareerShift was built to replace generic tool hype with a personal, structured map tied to your actual role and tasks.",
    paragraphs: [
      "Smart, capable professionals were getting stuck because most AI advice fell into two traps: too academic to act on, or too sensational to trust.",
      "CareerShift was built to replace guesswork and hype with a clear, personal roadmap — showing which parts of your role to automate, which human skills to strengthen, and where to focus over the next 12 months.",
    ],
  },
];
