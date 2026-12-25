export const SITE_URL = "https://careershift3b.com";
export const SITE_NAME = "CareerShift";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/new_logo11.png`;

export const PRICING = {
  saleName: "Christmas & New Year Sale",
  currency: "USD",
  price: 9,
  priceFormatted: "$9 USD",
  regularPrice: 99,
  regularPriceFormatted: "$99 USD",
  savingsFormatted: "$90 USD",
  discountBadge: "91% OFF",
  offerEndDate: "2027-01-31",
  offerEndLabel: "31 Jan 2027",
  taxNote: "Applicable taxes, if any, are calculated at checkout.",
  billingNote: "One-time payment charged only when you choose to unlock your full report at Stripe Checkout. No subscription or auto-renewal.",
  refundSummary: "Personalized digital report — non-refundable once the assessment or report generation begins.",
  refundPolicyPath: "/terms#18-no-refund-policy",
  freeScope: [
    "Create your CareerShift account",
    "Set up your profile, industry, and primary job role",
    "Preview how your assessment maps to your work",
    "Download the redacted sample report without signing up",
  ],
  paidScope: [
    "Full competency map aligned to your role",
    "Task-by-task BUILD IT, BOT IT & BLEND IT analysis",
    "Curated AI tool recommendations with pros & cons",
    "Personalized 12-month Career Intelligence Report & PDF export",
    "Up to 3 report generations for the same job role",
  ],
} as const;
