import { site } from "../config/site";
import { t } from "../content/copy";
import { pathFor, type RouteKey } from "../routes";

type Json = Record<string, unknown>;

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const abs = (path: string) => `${site.url}${path}`;

const pageTypes: Record<RouteKey, string> = {
  home: "WebPage",
  services: "CollectionPage",
  insurance: "WebPage",
  distribution: "WebPage",
  realestate: "WebPage",
  pricing: "WebPage",
  expertise: "WebPage",
  why: "WebPage",
  process: "WebPage",
  about: "AboutPage",
  faq: "FAQPage",
  contact: "ContactPage",
  terms: "WebPage",
  privacy: "WebPage",
  cookies: "WebPage",
};

function organization(): Json {
  return {
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    url: site.url,
    logo: abs("/logo-512.png"),
    image: abs("/og-image.png"),
    description: t.meta.home.description,
    areaServed: site.areaServed,
    knowsLanguage: ["en"],
    knowsAbout: [...t.services.groups.flatMap((g) => g.items.map((i) => i.title)), ...t.industries.items.map((i) => i.title)],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      availableLanguage: ["English"],
      url: abs(pathFor("contact")),
    },
  };
}

function website(): Json {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    inLanguage: "en-US",
    publisher: { "@id": orgId },
  };
}

function breadcrumbs(key: RouteKey): Json {
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(pathFor(key))}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.nav.breadcrumbHome, item: abs(pathFor("home")) },
      { "@type": "ListItem", position: 2, name: t.nav[key], item: abs(pathFor(key)) },
    ],
  };
}

function pageExtras(key: RouteKey, url: string): Json[] {
  switch (key) {
    case "services":
      return [
        {
          "@type": "ItemList",
          "@id": `${url}#services`,
          name: t.services.hero.title,
          itemListElement: t.services.groups.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              "@id": `${url}#${g.id}`,
              name: g.title,
              description: g.summary,
              serviceType: g.items.map((s) => s.title),
              provider: { "@id": orgId },
              areaServed: site.areaServed,
              url: `${url}#${g.id}`,
            },
          })),
        },
      ];
    case "insurance":
    case "distribution":
    case "realestate": {
      const industry = t.industries.items.find((i) => i.id === key)!;
      const page = t.industryPages[key];
      return [
        {
          "@type": "Service",
          "@id": `${url}#service`,
          name: page.hero.title,
          description: page.hero.lead,
          serviceType: page.solutions.items.map((s) => s.title),
          audience: { "@type": "BusinessAudience", name: industry.title },
          provider: { "@id": orgId },
          areaServed: site.areaServed,
          url,
        },
      ];
    }
    case "process":
      return [
        {
          "@type": "HowTo",
          "@id": `${url}#process`,
          name: t.process.hero.title,
          description: t.process.hero.lead,
          inLanguage: "en-US",
          step: t.process.phases.map((p, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: p.title,
            text: `${p.summary} ${p.outcome}`,
            url: `${url}#phase-${i + 1}`,
          })),
        },
      ];
    default:
      return [];
  }
}

/** JSON-LD graph for a page: Organization, WebSite, WebPage (+ FAQ, breadcrumbs, services, process). */
export function buildSchema(key: RouteKey): Json {
  const url = abs(pathFor(key));

  const webPage: Json = {
    "@type": pageTypes[key],
    "@id": `${url}#webpage`,
    url,
    name: t.meta[key].title,
    description: t.meta[key].description,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
  };
  if (key !== "home") webPage.breadcrumb = { "@id": `${url}#breadcrumb` };
  if (key === "faq") {
    webPage.mainEntity = t.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    }));
  }

  const graph: Json[] = [organization(), website(), webPage, ...pageExtras(key, url)];
  if (key !== "home") graph.push(breadcrumbs(key));

  return { "@context": "https://schema.org", "@graph": graph };
}
