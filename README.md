# Nodestrux

Marketing website for [Nodestrux](https://nodestrux.com), a company that builds, connects and modernizes business systems.

Built with React, TypeScript and Vite. Every page is prerendered to static HTML at build time, so the site works on any static host and is fully crawlable.

## Tech stack

- React 18 + React Router 6
- TypeScript
- Vite 5 (client build + SSR build used for prerendering)
- Netlify (hosting, Forms, redirects); an `.htaccess` is included for Apache hosts
- reCAPTCHA v2 on the contact form

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm start          # dev server on http://localhost:3000
```

## Scripts

| Command             | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `npm start`         | Start the Vite dev server                                            |
| `npm run build`     | Type-check, build client + SSR bundles, prerender all pages to `build/` |
| `npm run preview`   | Serve the production build on http://localhost:4173                  |
| `npm run typecheck` | Run the TypeScript compiler without emitting                         |

## How the build works

1. `vite build` creates the client bundle in `build/`.
2. `vite build --ssr` builds `src/entry-server.tsx` into `build-ssr/`.
3. `scripts/prerender.mjs` renders every route to `build/<slug>/index.html`, and also writes `404.html`, `sitemap.xml` and `robots.txt`.

Deploy the contents of `build/`.

## Project structure

```
public/            Static assets: icons, logos, OG image, tech logos, _redirects, .htaccess
scripts/
  prerender.mjs    Static HTML, sitemap and robots generation
src/
  config/site.ts   Company name, URL, facts, legal details, reCAPTCHA key: edit here first
  content/         Page copy and legal texts
  data/            Integration / technology data
  components/      Layout, header, footer, contact form, shared blocks
  pages/           One component per page
  seo/             Meta tags and JSON-LD schema
  routes.ts        Route keys and URL slugs
  entry-client.tsx Browser entry (hydration)
  entry-server.tsx Server render entry used by prerender
```

## Configuration

Most site-wide settings are in [`src/config/site.ts`](src/config/site.ts). Changes there flow through the UI, meta tags, schema and sitemap.

Optional environment variables (see [`.env.example`](.env.example)):

| Variable                  | Purpose                                                                 |
| ------------------------- | ----------------------------------------------------------------------- |
| `VITE_FORM_ENDPOINT`      | JSON endpoint for contact form submissions. If empty, Netlify Forms is used. |
| `VITE_RECAPTCHA_SITE_KEY` | Overrides the reCAPTCHA site key, e.g. Google's test key for local dev. |

The reCAPTCHA **secret** key is never stored in the repo. On Netlify, set `SITE_RECAPTCHA_KEY` and `SITE_RECAPTCHA_SECRET` under Site configuration → Environment variables.

## Adding a page

1. Add a key and slug in [`src/routes.ts`](src/routes.ts).
2. Create the page component in `src/pages/` and wire it up in [`src/App.tsx`](src/App.tsx).
3. Add its copy in `src/content/`.

The prerender script picks up new routes automatically.
