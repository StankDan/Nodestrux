import { site } from "../config/site";
import { t } from "../content/copy";
import { pathFor, type RouteKey } from "../routes";
import { buildSchema } from "./schema";

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** JSON inside <script> must not be able to close the tag. */
const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

/**
 * All SEO tags for a page as an HTML string. Every tag carries `data-seo` so the
 * client can swap them on navigation (see HeadManager). `key === null` → 404 page.
 */
export function renderHead(key: RouteKey | null): string {
  if (key === null) {
    return [
      `<title data-seo>${esc(`${t.notFound.title} | ${site.name}`)}</title>`,
      `<meta data-seo name="robots" content="noindex, follow" />`,
    ].join("\n    ");
  }

  const { title, description } = t.meta[key];
  const url = `${site.url}${pathFor(key)}`;
  const tags = [
    `<title data-seo>${esc(title)}</title>`,
    `<meta data-seo name="description" content="${esc(description)}" />`,
    `<meta data-seo name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link data-seo rel="canonical" href="${url}" />`,
    `<meta data-seo property="og:type" content="website" />`,
    `<meta data-seo property="og:site_name" content="${esc(site.name)}" />`,
    `<meta data-seo property="og:title" content="${esc(title)}" />`,
    `<meta data-seo property="og:description" content="${esc(description)}" />`,
    `<meta data-seo property="og:url" content="${url}" />`,
    `<meta data-seo property="og:locale" content="en_US" />`,
    `<meta data-seo property="og:image" content="${site.url}/og-image.png" />`,
    `<meta data-seo property="og:image:width" content="1200" />`,
    `<meta data-seo property="og:image:height" content="630" />`,
    `<meta data-seo property="og:image:alt" content="${esc(site.name)}" />`,
    `<meta data-seo name="twitter:card" content="summary_large_image" />`,
    `<meta data-seo name="twitter:image" content="${site.url}/og-image.png" />`,
    `<meta data-seo name="twitter:title" content="${esc(title)}" />`,
    `<meta data-seo name="twitter:description" content="${esc(description)}" />`,
    `<script data-seo type="application/ld+json">${safeJson(buildSchema(key))}</script>`,
  ];
  return tags.join("\n    ");
}
