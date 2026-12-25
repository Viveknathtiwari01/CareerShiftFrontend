import { useEffect } from "react";
import { DEFAULT_OG_IMAGE, PRICING, SITE_NAME, SITE_URL } from "@/config/site";
import type { FaqEntry } from "@/data/faqs";

export interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  ogImage?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function PageSEO({
  title,
  description,
  path,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  jsonLd,
}: PageSEOProps) {
  const canonicalUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertLink("canonical", canonicalUrl);

    // Open Graph
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", ogImage);

    // Twitter
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);

    // Robots handling (coordinates with RouteRobots via data-page-noindex)
    const html = document.documentElement;
    if (noIndex) {
      html.setAttribute("data-page-noindex", "true");
      upsertMeta("name", "robots", "noindex, nofollow");
    } else {
      html.removeAttribute("data-page-noindex");
    }

    // Remove previous dynamic JSON-LD nodes
    document.querySelectorAll('script[data-page-seo="jsonld"]').forEach((node) => node.remove());

    if (serializedJsonLd) {
      const payloads = JSON.parse(serializedJsonLd) as Record<string, unknown> | Record<string, unknown>[];
      const list = Array.isArray(payloads) ? payloads : [payloads];
      list.forEach((schema) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-page-seo", "jsonld");
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.documentElement.removeAttribute("data-page-noindex");
    };
  }, [title, description, canonicalUrl, ogType, ogImage, noIndex, serializedJsonLd]);

  return null;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "Noorak Ventures FZE LLC",
    url: `${SITE_URL}/`,
    logo: DEFAULT_OG_IMAGE,
    sameAs: [
      "https://www.linkedin.com/company/careershift3b/",
      "https://www.instagram.com/careershift3b/",
    ],
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      "AI Career Readiness Assessment analyzing your role, tasks, and skills to map what to Build, Bot, and Blend.",
  };
}

export function buildProductOfferSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "CareerShift Career Intelligence Report",
    description:
      "Personalized AI Career Readiness Assessment and downloadable Career Intelligence Report covering BUILD IT, BOT IT, and BLEND IT opportunities, curated AI tools, and a 12-month roadmap.",
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    image: DEFAULT_OG_IMAGE,
    url: `${SITE_URL}/pricing`,
    offers: {
      "@type": "Offer",
      price: String(PRICING.price),
      priceCurrency: PRICING.currency,
      priceValidUntil: PRICING.offerEndDate,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/pricing`,
      description: `${PRICING.saleName} — regular price ${PRICING.regularPriceFormatted}. One-time digital purchase. ${PRICING.taxNote}`,
    },
  };
}

export function buildFaqSchema(items: FaqEntry[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.plain,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`,
    })),
  };
}
