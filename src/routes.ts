export const routeKeys = ["home", "services", "insurance", "distribution", "realestate", "pricing", "expertise", "why", "process", "about", "faq", "contact", "terms", "privacy", "cookies"] as const;
export type RouteKey = (typeof routeKeys)[number];

/** URL slug for every page. */
export const slugs: Record<RouteKey, string> = {
  home: "",
  services: "services",
  insurance: "insurance",
  distribution: "distribution",
  realestate: "real-estate",
  pricing: "pricing",
  expertise: "expertise",
  why: "why-us",
  process: "approach",
  about: "about",
  faq: "faq",
  contact: "contact",
  terms: "terms-of-service",
  privacy: "privacy-policy",
  cookies: "cookie-policy",
};

/** Canonical path for a page, always with trailing slash (matches prerendered folders). */
export function pathFor(key: RouteKey, hash?: string): string {
  const slug = slugs[key];
  const base = slug ? `/${slug}/` : "/";
  return hash ? `${base}#${hash}` : base;
}

/** Resolve a pathname such as "/services/" to its page. */
export function matchPath(pathname: string): RouteKey | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length > 1) return null;
  return routeKeys.find((k) => slugs[k] === (parts[0] ?? "")) ?? null;
}

export function allPages(): { key: RouteKey; path: string }[] {
  return routeKeys.map((key) => ({ key, path: pathFor(key) }));
}
