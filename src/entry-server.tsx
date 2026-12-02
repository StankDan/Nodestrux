import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { App } from "./App";
import { site } from "./config/site";
import { allPages, matchPath } from "./routes";
import { renderHead } from "./seo/head";

export { allPages, site };

/** Render one URL to static HTML for the prerender step (scripts/prerender.mjs). */
export function render(url: string): { html: string; head: string } {

  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  return { html, head: renderHead(matchPath(url)) };
}
