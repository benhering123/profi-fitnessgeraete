// JSON-LD check for every crawled page.
//
// For each <script type="application/ld+json"> block: the JSON must parse, the
// top level must declare a schema.org @context, and every typed node (including
// nodes nested inside @graph or inside other nodes) must carry the properties
// listed in REQUIRED for its @type. A node that only references another by
// "@id" is a pointer and is not checked again.
//
// Usage on its own: node scripts/check-schema.mjs http://localhost:3000

import path from "node:path";
import { fileURLToPath } from "node:url";
import { crawl, decode } from "./crawl-links.mjs";

// Property names a node of the given @type must have. A nested array means
// "at least one of these". The lists follow the schema.org definitions and the
// properties Google's rich result types require.
const REQUIRED = {
  Organization: ["name"],
  Person: ["name"],
  WebSite: ["name", "url"],
  WebPage: [["name", "headline"], "url"],
  Article: ["headline", "author", "datePublished"],
  BlogPosting: ["headline", "author", "datePublished"],
  BreadcrumbList: ["itemListElement"],
  ItemList: ["itemListElement"],
  ListItem: ["position"],
  FAQPage: ["mainEntity"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  HowTo: ["name", "step"],
  HowToStep: ["text"],
  PostalAddress: [["streetAddress", "addressLocality"], "addressCountry"],
};

const present = (v) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);

function typesOf(node) {
  const t = node["@type"];
  return Array.isArray(t) ? t : t ? [t] : [];
}

/** Walks every object in the document and yields [node, jsonPath]. */
function* nodes(value, at = "$") {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) yield* nodes(value[i], `${at}[${i}]`);
  } else if (value && typeof value === "object") {
    yield [value, at];
    for (const [k, v] of Object.entries(value)) if (typeof v === "object") yield* nodes(v, `${at}.${k}`);
  }
}

function checkNode(node, at, problems) {
  const types = typesOf(node);
  const isPointer = node["@id"] && Object.keys(node).every((k) => ["@id", "@type", "name"].includes(k));
  if (isPointer) return;
  for (const type of types) {
    for (const rule of REQUIRED[type] ?? []) {
      const options = Array.isArray(rule) ? rule : [rule];
      if (!options.some((k) => present(node[k]))) problems.push(`${type} at ${at} lacks ${options.join(" or ")}`);
    }
    // Breadcrumb items need a name, and every item except the last needs a URL.
    if (type === "BreadcrumbList" && Array.isArray(node.itemListElement)) {
      node.itemListElement.forEach((li, i) => {
        if (!present(li?.name)) problems.push(`BreadcrumbList item ${i + 1} at ${at} lacks name`);
        if (i < node.itemListElement.length - 1 && !present(li?.item))
          problems.push(`BreadcrumbList item ${i + 1} at ${at} lacks item URL`);
        if (li?.position !== i + 1) problems.push(`BreadcrumbList item ${i + 1} at ${at} has position ${li?.position}`);
      });
    }
  }
}

/** Checks one HTML document. Returns { blocks, types: Set, problems: [] }. */
export function checkHtml(html) {
  const problems = [];
  const types = new Set();
  const blocks = [...html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  blocks.forEach((m, i) => {
    let doc;
    try {
      doc = JSON.parse(m[1].trim().startsWith("{") || m[1].trim().startsWith("[") ? m[1] : decode(m[1]));
    } catch (err) {
      problems.push(`block ${i + 1}: JSON does not parse (${err.message})`);
      return;
    }
    for (const top of Array.isArray(doc) ? doc : [doc]) {
      const ctx = top?.["@context"];
      const ctxOk = typeof ctx === "string" ? /^https?:\/\/schema\.org\/?$/.test(ctx) : ctx && /schema\.org/.test(JSON.stringify(ctx));
      if (!ctxOk) problems.push(`block ${i + 1}: @context is not schema.org`);
      for (const [node, at] of nodes(top, `block${i + 1}`)) {
        typesOf(node).forEach((t) => types.add(t));
        checkNode(node, at, problems);
      }
    }
  });
  return { blocks: blocks.length, types, problems };
}

/** Checks every 200 HTML page of a crawl result. */
export function checkSchema(pages) {
  const failures = [];
  const notes = [];
  let blocks = 0;
  const allTypes = new Set();
  for (const [p, pg] of pages) {
    if (pg.status !== 200 || !pg.html) continue;
    const r = checkHtml(pg.html);
    blocks += r.blocks;
    r.types.forEach((t) => allTypes.add(t));
    for (const problem of r.problems) failures.push(`${p}: ${problem}`);
    if (r.blocks === 0) notes.push(`${p}: no JSON-LD on this page`);
  }
  const summary = `${blocks} JSON-LD blocks parsed; types seen: ${[...allTypes].sort().join(", ") || "none"}`;
  return { ok: failures.length === 0, summary, failures, notes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const base = process.argv[2];
  if (!base) {
    console.error("usage: node scripts/check-schema.mjs <base-url of a running build>");
    process.exit(2);
  }
  const { pages } = await crawl({ base });
  const r = checkSchema(pages);
  console.log(`${r.ok ? "PASS" : "FAIL"}  schema: ${r.summary}`);
  for (const f of r.failures) console.log(`      - ${f}`);
  for (const n of r.notes) console.log(`      note: ${n}`);
  process.exit(r.ok ? 0 : 1);
}
