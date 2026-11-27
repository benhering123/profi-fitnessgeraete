// Internal link crawler for the built site.
//
// Starts at "/" on a running server and follows every same-site <a href>.
// It reports four things:
//   broken  - an internal link whose target does not answer 200 (redirects count as broken)
//   orphan  - a page listed in the sitemap or produced by the build that the crawl never reached
//   depth   - a reachable page more than MAX_DEPTH clicks away from the home page
//   posts   - a published post with fewer than MIN_POST_LINKS in-body links in or out
//
// Usage on its own: node scripts/crawl-links.mjs http://localhost:3000
// (the site must already be built and served).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const MAX_DEPTH = 2;
export const MIN_POST_LINKS = 3;

// ---------- Facts about this repo, read from disk ----------

/** Canonical origin the site declares in lib/schema.ts (used by sitemap and canonical tags). */
export function canonicalOrigin(root = ROOT) {
  const src = fs.readFileSync(path.join(root, "lib", "schema.ts"), "utf8");
  const m = /SITE_URL\s*=\s*["']([^"']+)["']/.exec(src);
  if (!m) throw new Error("lib/schema.ts: SITE_URL not found");
  return m[1].replace(/\/$/, "");
}

/** HTML routes the last build prerendered, without framework-internal and non-HTML routes. */
export function builtRoutes(root = ROOT) {
  const file = path.join(root, ".next", "prerender-manifest.json");
  const routes = Object.keys(JSON.parse(fs.readFileSync(file, "utf8")).routes);
  return routes.filter((r) => !r.startsWith("/_") && !r.includes("[") && !/\.[a-z0-9]+$/i.test(r)).sort();
}

/**
 * Published posts: content/posts/*.mdx whose `meta` is not marked `draft: true`.
 * Returns their URL paths. Drafts are not built, so they are not checked.
 */
export function publishedPosts(root = ROOT) {
  const dir = path.join(root, "content", "posts");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .flatMap((f) => {
      const src = fs.readFileSync(path.join(dir, f), "utf8");
      const slug = /slug:\s*["']([^"']+)["']/.exec(src)?.[1];
      const draft = /draft:\s*true\b/.test(src);
      return slug && !draft ? [`/${slug}`] : [];
    });
}

// ---------- HTML helpers (regex based; the markup is our own build output) ----------

const ENTITIES = { "&amp;": "&", "&quot;": '"', "&#39;": "'", "&#x27;": "'", "&lt;": "<", "&gt;": ">" };
export const decode = (s) => s.replace(/&(amp|quot|#39|#x27|lt|gt);/g, (e) => ENTITIES[e]);

export function stripNonContent(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<template\b[\s\S]*?<\/template>/gi, "");
}

function hrefs(html) {
  return [...html.matchAll(/<a\b[^>]*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => decode(m[1] ?? m[2]));
}

/** The <main> element without breadcrumb or other <nav> blocks: the page's own body copy. */
function bodyRegion(html) {
  const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? "";
  return main.replace(/<nav\b[\s\S]*?<\/nav>/gi, "");
}

/** Normalises an href to a site path, or returns null when it points elsewhere. */
function toInternalPath(href, hosts) {
  if (!href || href.startsWith("#") || /^(mailto|tel|javascript|data):/i.test(href)) return null;
  let url;
  try {
    url = new URL(href, "http://internal.invalid");
  } catch {
    return null;
  }
  if (url.host !== "internal.invalid" && !hosts.has(url.host)) return null;
  const p = url.pathname.replace(/(.)\/$/, "$1");
  return p;
}

// ---------- Crawl ----------

async function get(base, p) {
  try {
    const res = await fetch(base + p, { redirect: "manual" });
    const type = res.headers.get("content-type") ?? "";
    const text = /html|xml|text/.test(type) ? await res.text() : "";
    return { status: res.status, html: type.includes("text/html") ? text : "", text };
  } catch (err) {
    return { status: 0, html: "", text: "", error: String(err.message ?? err) };
  }
}

/**
 * Crawls the site at `base`. Returns the result object plus `pages`, a Map of
 * path -> { status, html, depth } for every internal URL the crawl touched,
 * which the schema and similarity checks reuse.
 */
export async function crawl({ base, root = ROOT }) {
  base = base.replace(/\/$/, "");
  const canonical = canonicalOrigin(root);
  const hosts = new Set([new URL(base).host, new URL(canonical).host]);

  const pages = new Map(); // path -> { status, html, depth }
  const linksFrom = new Map(); // path -> Set of internal targets anywhere on the page
  const bodyLinksFrom = new Map(); // path -> Set of internal targets inside <main>, minus <nav>
  const referrers = new Map(); // target -> Set of source pages

  let frontier = ["/"];
  pages.set("/", { depth: 0 });
  for (let depth = 0; frontier.length; depth++) {
    const next = [];
    const results = await Promise.all(frontier.map((p) => get(base, p)));
    frontier.forEach((p, i) => {
      const page = Object.assign(pages.get(p), results[i]);
      if (page.status !== 200 || !page.html) return;
      const clean = stripNonContent(page.html);
      const all = new Set(hrefs(clean).map((h) => toInternalPath(h, hosts)).filter(Boolean));
      const body = new Set(hrefs(bodyRegion(clean)).map((h) => toInternalPath(h, hosts)).filter(Boolean));
      all.delete(p);
      body.delete(p);
      linksFrom.set(p, all);
      bodyLinksFrom.set(p, body);
      for (const target of all) {
        if (!referrers.has(target)) referrers.set(target, new Set());
        referrers.get(target).add(p);
        if (!pages.has(target)) {
          pages.set(target, { depth: depth + 1 });
          next.push(target);
        }
      }
    });
    frontier = next;
  }

  // Sitemap entries, mapped from the canonical host onto the local server.
  const sitemapRes = await get(base, "/sitemap.xml");
  const sitemapPaths = [...(sitemapRes.text ?? "").matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((m) => toInternalPath(decode(m[1]), hosts))
    .filter(Boolean);

  const failures = [];
  const broken = [...pages].filter(([, pg]) => pg.status !== 200);
  for (const [p, pg] of broken) {
    const from = [...(referrers.get(p) ?? [])].join(", ") || "start";
    failures.push(`broken link: ${p} answered ${pg.status || pg.error} (linked from ${from})`);
  }
  if (sitemapRes.status !== 200) failures.push(`sitemap.xml answered ${sitemapRes.status}`);
  for (const p of sitemapPaths) {
    if (!pages.has(p)) failures.push(`orphan: ${p} is in the sitemap but no link leads to it from /`);
  }
  for (const p of builtRoutes(root)) {
    if (!pages.has(p)) failures.push(`orphan: ${p} was built but no link leads to it from /`);
    // Drafts shown with SHOW_DRAFTS=1 carry robots noindex and stay out of the sitemap on purpose.
    const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(pages.get(p)?.html ?? "");
    if (!noindex && !sitemapPaths.includes(p)) failures.push(`sitemap gap: built page ${p} is missing from sitemap.xml`);
  }
  for (const [p, pg] of pages) {
    if (pg.status === 200 && pg.depth > MAX_DEPTH) failures.push(`too deep: ${p} is ${pg.depth} clicks from /`);
  }

  const posts = publishedPosts(root);
  for (const post of posts) {
    const out = bodyLinksFrom.get(post)?.size ?? 0;
    const inbound = [...bodyLinksFrom].filter(([src, set]) => src !== post && set.has(post)).length;
    if (out < MIN_POST_LINKS) failures.push(`post ${post}: ${out} in-body internal links out, needs ${MIN_POST_LINKS}`);
    if (inbound < MIN_POST_LINKS) failures.push(`post ${post}: linked in-body from ${inbound} pages, needs ${MIN_POST_LINKS}`);
  }

  const okPages = [...pages.values()].filter((pg) => pg.status === 200).length;
  const deepest = Math.max(0, ...[...pages.values()].filter((pg) => pg.status === 200).map((pg) => pg.depth));
  const summary =
    `${okPages} pages reached, ${broken.length} broken, deepest ${deepest} clicks, ` +
    `${sitemapPaths.length} sitemap URLs, ${posts.length} published posts checked for ${MIN_POST_LINKS}+ links in/out`;
  return { ok: failures.length === 0, summary, failures, pages };
}

// ---------- CLI ----------

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const base = process.argv[2];
  if (!base) {
    console.error("usage: node scripts/crawl-links.mjs <base-url of a running build>");
    process.exit(2);
  }
  const r = await crawl({ base });
  console.log(`${r.ok ? "PASS" : "FAIL"}  links: ${r.summary}`);
  for (const f of r.failures) console.log(`      - ${f}`);
  process.exit(r.ok ? 0 : 1);
}
