/**
 * Central company settings - change them here and they update across the whole site
 * (UI, meta tags, schema, sitemap).
 */
export const site = {
  name: "Nodestrux",
  shortName: "Nodestrux",
  /** Short descriptor shown under the logo in the footer. */
  tagline: "Build, connect & modernize business systems",
  /** Production URL without trailing slash - used for canonical links, sitemap and schema. */
  url: "https://nodestrux.com",
  // No email address on the site - every contact goes through the contact form. Submissions go to
  // Netlify Forms; the receiving inbox is set in the Netlify UI (Forms -> Form notifications).
  areaServed: ["United States"],
  /** Facts shown on the About page and in its copy. */
  facts: {
    yearsExperience: "10+",
    projects: "30",
  },
  /** Legal entity details shown on the Terms, Privacy and Cookie pages - placeholders until registered. */
  legal: {
    entity: "Nodestrux [legal form]",
    address: "[Street address], [City], [State] [ZIP code]",
    jurisdiction: "[Country]",
  },
  /**
   * reCAPTCHA v2 ("I'm not a robot" checkbox) site key - public by design, so it lives in code.
   * VITE_RECAPTCHA_SITE_KEY overrides it (e.g. Google's test key for local dev). The matching
   * SECRET key is set only in Netlify (SITE_RECAPTCHA_SECRET), never here.
   */
  recaptchaSiteKey:
    (import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined) ||
    "6LdiijsuAAAAAOzPY56IPL-DjaK9qA33uoJTnu1-",
  /** Optional JSON endpoint that replaces Netlify Forms for the contact form (see .env.example). */
  formEndpoint:
    (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? "",
};
