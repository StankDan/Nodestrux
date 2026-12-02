// Turns the client build into static HTML: one folder per page (build/services/index.html …),
// so every URL works on direct load, refresh and "open in new tab" - on any static host.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = join(root, "build");
const ssrDir = join(root, "build-ssr");

const { render, allPages, site } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);
// Read before the loop: the home page overwrites build/index.html.
const template = await readFile(join(buildDir, "index.html"), "utf8");

function page(url) {
  const { html, head } = render(url);
  return template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
}

async function write(file, content) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content, "utf8");
}

const pages = allPages();
for (const { path } of pages) {
  await write(join(buildDir, path, "index.html"), page(path));
}

// 404 page - served by hosts that support a custom 404 document.
await write(join(buildDir, "404.html"), page("/404/"));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .map(
    ({ key, path }) =>
      `  <url>\n    <loc>${site.url}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${key === "home" ? "1.0" : "0.8"}</priority>\n  </url>`,
  )
  .join("\n");
await write(
  join(buildDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

await write(
  join(buildDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log(
  `Prerendered ${pages.length} pages + 404, sitemap.xml and robots.txt into build/`,
);
