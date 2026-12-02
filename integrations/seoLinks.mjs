// Post-build link hygiene for GitHub Pages, which 301s every directory URL
// that lacks a trailing slash (/about -> /about/). Search Console reported
// those 301s as "Page with redirect" and the old language switcher's links to
// /ar/tags/..., /zh/reading/ and unprefixed /posts/<slug>-ar as 404s.
//
// 1. Rewrite internal href="/path" to href="/path/" when public/path/index.html
//    exists, so internal links point straight at the 200 URL.
// 2. Write meta-refresh redirect stubs for URLs Google already knows that have
//    no page: /posts/<slug>-ar/ -> /ar/posts/<slug>-ar/, and /ar|zh/<page>/ ->
//    /<page>/ for English-only sections (tags, reading, publications, ...).
// 3. Log internal links whose target does not exist.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ORIGIN = "https://davidaw.ad";
const LOCALES = ["ar", "zh"];

const walk = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const isFile = p => fs.existsSync(p) && fs.statSync(p).isFile();

export const redirectStub = to => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Redirecting to ${to}</title>
<meta http-equiv="refresh" content="0;url=${to}"><meta name="robots" content="noindex">
<link rel="canonical" href="${SITE_ORIGIN}${to}"></head>
<body data-pagefind-ignore="all"><a href="${to}">${to}</a></body></html>
`;

/** Path-only href ("/a/b") with no extension and no trailing slash. */
export function withTrailingSlash(href, hasDirIndex) {
  const m = href.match(/^(https:\/\/davidaw\.ad)?(\/[^"'#?\s]*?)([?#][^"'\s]*)?$/);
  if (!m) return href;
  const [, origin = "", p, rest = ""] = m;
  if (p === "/" || p.endsWith("/") || /\.[a-z0-9]+$/i.test(p)) return href;
  return hasDirIndex(p) ? `${origin}${p}/${rest}` : href;
}

export function planRedirects(outDir) {
  const has = rel => isFile(path.join(outDir, rel, "index.html"));
  const stubs = new Map();
  // Arabic posts were once linked without the /ar prefix.
  const arPosts = path.join(outDir, "ar", "posts");
  if (fs.existsSync(arPosts)) {
    for (const slug of fs.readdirSync(arPosts)) {
      if (slug.endsWith("-ar") && !has(`posts/${slug}`))
        stubs.set(`posts/${slug}`, `/ar/posts/${slug}/`);
    }
  }
  // English-only sections the old switcher linked under /ar and /zh.
  const sections = fs
    .readdirSync(outDir, { withFileTypes: true })
    .filter(e => e.isDirectory() && !LOCALES.includes(e.name) && has(e.name))
    .map(e => e.name);
  const tags = fs.existsSync(path.join(outDir, "tags"))
    ? fs.readdirSync(path.join(outDir, "tags")).filter(t => has(`tags/${t}`)).map(t => `tags/${t}`)
    : [];
  for (const locale of LOCALES) {
    if (!has(locale)) continue;
    for (const rel of [...sections, ...tags]) {
      if (!has(`${locale}/${rel}`)) stubs.set(`${locale}/${rel}`, `/${rel}/`);
    }
  }
  return stubs;
}

export default function seoLinks() {
  return {
    name: "seo-links",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const hasDirIndex = p =>
          isFile(path.join(outDir, decodeURIComponent(p), "index.html"));

        const stubs = planRedirects(outDir);
        for (const [rel, to] of stubs) {
          const file = path.join(outDir, rel, "index.html");
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, redirectStub(to));
        }

        let rewritten = 0;
        const broken = new Map();
        for (const file of walk(outDir).filter(f => f.endsWith(".html"))) {
          const html = fs.readFileSync(file, "utf8");
          const out = html.replace(/href="([^"]*)"/g, (all, href) => {
            const next = withTrailingSlash(href, hasDirIndex);
            if (next !== href) rewritten++;
            const m = next.match(/^(?:https:\/\/davidaw\.ad)?(\/[^"#?]*)/);
            if (m && !next.startsWith("//")) {
              const p = decodeURIComponent(m[1]);
              const ok =
                isFile(path.join(outDir, p)) ||
                isFile(path.join(outDir, p, "index.html")) ||
                p.startsWith("/cdn-cgi/");
              if (!ok) broken.set(p, path.relative(outDir, file));
            }
            return `href="${next}"`;
          });
          if (out !== html) fs.writeFileSync(file, out);
        }
        logger.info(`${stubs.size} redirect stubs, ${rewritten} hrefs given a trailing slash`);
        for (const [p, from] of broken) logger.warn(`broken internal link ${p} (from ${from})`);
      },
    },
  };
}
