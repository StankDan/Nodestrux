import type { IntegrationGroupId } from "../data/integrations";
import type { RouteKey } from "../routes";

export interface Hero {
  eyebrow: string;
  title: string;
  lead: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface TitledList {
  title: string;
  items: string[];
}

export type ServiceGroupId = "integrations" | "platforms" | "modernization" | "advisory";

/** Each industry also has its own landing page - the id doubles as its route key. */
export type IndustryId = "insurance" | "distribution" | "realestate";

export interface Industry {
  id: IndustryId;
  title: string;
  text: string;
  focus: string[];
}

export interface ServiceGroup {
  id: ServiceGroupId;
  title: string;
  summary: string;
  items: TitledText[];
  tags: string[];
}

export interface Phase {
  title: string;
  summary: string;
  activities: string[];
  outcome: string;
}

/** Industry landing page: hero, problems, solutions, systems, anonymized project example. */
export interface IndustryPage {
  hero: Hero;
  problems: { eyebrow: string; title: string; items: TitledText[] };
  solutions: { eyebrow: string; title: string; items: TitledText[] };
  systems: { eyebrow: string; title: string; lead: string; groups: TitledList[] };
  caseStudies: { eyebrow: string; items: CaseStudy[] };
}

export interface CaseStudy {
  title: string;
  challenge: string;
  solution: string;
  results: string[];
}

/** A price card on the Pricing page; the id links it to its service section or industry page. */
export interface PriceItem<Id extends string> {
  id: Id;
  title: string;
  price: string;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalDoc {
  hero: Hero;
  sections: LegalSection[];
}

export type LegalKey = "terms" | "privacy" | "cookies";

export interface Content {
  meta: Record<RouteKey, { title: string; description: string }>;
  nav: Record<RouteKey, string> & {
    cta: string;
    industries: string;
    allServices: string;
    menu: string;
    close: string;
    skipToContent: string;
    breadcrumbHome: string;
    toggleTheme: string;
  };
  common: {
    startConversation: string;
    seeProcess: string;
    learnMore: string;
    phase: string;
    outcome: string;
    activities: string;
    step: string;
    challenge: string;
    solution: string;
    results: string;
  };
  home: {
    hero: Hero & { primary: string; secondary: string };
    problems: { eyebrow: string; title: string; items: TitledText[] };
    services: { eyebrow: string; title: string; lead: string };
    process: { eyebrow: string; title: string; lead: string; steps: Pick<Phase, "title" | "summary">[] };
  };
  integrationGroups: Record<IntegrationGroupId, string>;
  industries: { eyebrow: string; title: string; lead: string; navLabel: string; items: Industry[] };
  industryPages: Record<IndustryId, IndustryPage>;
  services: {
    hero: Hero;
    groups: ServiceGroup[];
    navLabel: string;
  };
  expertise: {
    hero: Hero;
    intro: { title: string; paragraphs: string[] };
    architecture: { eyebrow: string; title: string; lead: string; layers: TitledList[] };
    strategy: { eyebrow: string; title: string; blocks: TitledList[] };
    capabilities: TitledList;
    integrations: { eyebrow: string; title: string; lead: string };
  };
  process: {
    hero: Hero;
    phases: Phase[];
    practices: { eyebrow: string; title: string; lead: string; items: TitledText[] };
    models: { eyebrow: string; title: string; lead: string; items: TitledText[] };
  };
  whyUs: {
    hero: Hero;
    reasons: { eyebrow: string; title: string; lead: string; items: TitledText[] };
    comparison: { eyebrow: string; title: string; lead: string; us: string; them: string; rows: [string, string][] };
    commitments: { eyebrow: string; title: string; items: string[] };
  };
  about: {
    hero: Hero;
    story: { title: string; paragraphs: string[] };
    facts: { eyebrow: string; title: string; items: { value: string; label: string }[] };
    team: { eyebrow: string; title: string; lead: string; items: TitledText[] };
  };
  faq: {
    hero: Hero;
    items: FaqItem[];
  };
  pricing: {
    hero: Hero;
    note: string;
    byService: { eyebrow: string; title: string; lead: string; items: PriceItem<ServiceGroupId>[] };
    models: { eyebrow: string; title: string; lead: string; items: (TitledText & { price: string; points: string[] })[] };
    factors: { eyebrow: string; title: string; lead: string; items: TitledText[] };
  };
  contact: {
    hero: Hero;
    form: {
      name: string;
      email: string;
      company: string;
      interest: string;
      interestPlaceholder: string;
      interestOptions: string[];
      timeline: string;
      timelineOptions: string[];
      message: string;
      messagePlaceholder: string;
      consent: string;
      submit: string;
      sending: string;
      submitHint: string;
      recaptchaError: string;
      required: string;
      invalidEmail: string;
      successTitle: string;
      successText: string;
      error: string;
      sendAnother: string;
    };
    aside: {
      title: string;
      steps: string[];
      responseLabel: string;
      responseValue: string;
    };
  };
  footer: {
    tagline: string;
    pages: string;
    services: string;
    industries: string;
    contact: string;
    rights: string;
    legal: string;
  };
  legal: Record<LegalKey, LegalDoc> & { updatedLabel: string; updated: string };
  notFound: { title: string; lead: string; back: string };
}
