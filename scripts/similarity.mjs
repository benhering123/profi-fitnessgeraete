// Copy-overlap check against the telju.de blog.
//
// Method: word shingle containment. Each text block is lower-cased, reduced to
// letters and digits, and cut into overlapping runs of SHINGLE words. For every
// paragraph or list item on this site (at least MIN_WORDS long) the score is
// the share of its shingles that also occur anywhere in the telju.de blog
// corpus. A block fails at THRESHOLD or above.
//
// Why these numbers: six-word runs rarely repeat by chance in German prose, so
// a shared run means copied wording. 0.30 means close to a third of a block's
// runs exist on telju.de; a lightly reworded copy still lands far above that,
// while independent text on the same topic scores near zero.
//
// The telju.de pages are cached in the OS temp folder for CACHE_DAYS.
// Before judging the site, a self-test proves the detector fires: a real
// telju.de paragraph, verbatim and lightly reworded, must score at or above
// THRESHOLD, and the same words in shuffled order must score below it.
//
// Usage on its own: node scripts/similarity.mjs http://localhost:3000
//                   node scripts/similarity.mjs --self-test

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { crawl, decode, stripNonContent } from "./crawl-links.mjs";

export const SHINGLE = 6;
export const THRESHOLD = 0.3;
export const MIN_WORDS = 12;
const CACHE_DAYS = 7;
const BLOG_SITEMAP = "https://www.telju.de/sitemap-0.xml";
const BLOG_PREFIX = "https://www.telju.de/blog/";
const CACHE_DIR = path.join(os.tmpdir(), "telju-blog-copy-cache");

// ---------- Text handling ----------

export function words(text) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

export function shingles(text) {
  const w = words(text);
  const out = new Set();
  for (let i = 0; i + SHINGLE <= w.length; i++) out.add(w.slice(i, i + SHINGLE).join(" "));
  return out;
}

/** Share of the block's shingles found in the corpus set (0..1). */
export function containment(text, corpus) {
  const s = shingles(text);
  if (s.size === 0) return 0;
  let hit = 0;
  for (const x of s) if (corpus.has(x)) hit++;
  return hit / s.size;
}

/** Paragraph-like text blocks of an HTML fragment. */
export function textBlocks(html) {
  const clean = stripNonContent(html);
  return [...clean.matchAll(/<(p|li|td|dd|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((m) => decode(m[2].replace(/<[^>]+>/g, " ")).replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ").trim())
    .filter((t) => words(t).length >= MIN_WORDS);
}

// ---------- telju.de corpus ----------

async function cachedGet(url) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const file = path.join(CACHE_DIR, crypto.createHash("sha1").update(url).digest("hex") + ".html");
  if (fs.existsSync(file) && Date.now() - fs.statSync(file).mtimeMs < CACHE_DAYS * 864e5) {
    return fs.readFileSync(file, "utf8");
  }
  const res = await fetch(url, { headers: { "user-agent": "copy-overlap-check/1.0" } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const body = await res.text();
  fs.writeFileSync(file, body);
  return body;
}

/** Fetches (or reads from cache) every telju.de/blog/<slug> page. Returns [{ url, blocks }]. */
export async function loadCorpus() {
  const sitemap = await cachedGet(BLOG_SITEMAP);
  const urls = [...new Set([...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]))]
    .filter((u) => u.startsWith(BLOG_PREFIX) && u.length > BLOG_PREFIX.length)
    .sort();
  if (urls.length === 0) throw new Error("no telju.de/blog posts found in the sitemap");
  const docs = [];
  for (let i = 0; i < urls.length; i += 6) {
    const batch = urls.slice(i, i + 6);
    const pages = await Promise.all(batch.map((u) => cachedGet(u)));
    batch.forEach((url, j) => docs.push({ url, blocks: textBlocks(pages[j]) }));
  }
  return docs;
}

// ---------- Self-test ----------

function seededShuffle(list) {
  const a = [...list];
  let seed = 7;
  for (let i = a.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Runs the detector on a real telju.de paragraph and two variants of it. */
export function selfTest(docs, corpus) {
  const sample = docs.flatMap((d) => d.blocks.map((b) => ({ url: d.url, text: b }))).find((b) => words(b.text).length >= 40);
  if (!sample) return { ok: false, lines: ["no telju.de paragraph of 40+ words to test with"] };
  const w = sample.text.split(" ");
  const reworded = w.map((x, i) => (i % 15 === 14 ? "zudem" : x)).join(" ").toUpperCase();
  const shuffled = seededShuffle(words(sample.text)).join(" ");
  const cases = [
    { name: "verbatim telju.de paragraph", text: sample.text, shouldFire: true },
    { name: "same paragraph, every 15th word replaced, case changed", text: reworded, shouldFire: true },
    { name: "same words in shuffled order", text: shuffled, shouldFire: false },
  ];
  const lines = [`sample from ${sample.url}: "${sample.text.slice(0, 90)}..."`];
  let ok = true;
  for (const c of cases) {
    const score = containment(c.text, corpus);
    const fired = score >= THRESHOLD;
    if (fired !== c.shouldFire) ok = false;
    lines.push(`${fired === c.shouldFire ? "ok " : "BAD"} ${c.name}: ${score.toFixed(2)} (${fired ? "flagged" : "not flagged"})`);
  }
  return { ok, lines };
}

// ---------- Check ----------

/** Compares every text block inside <main> of the crawled pages with the telju.de corpus. */
export async function checkSimilarity(pages) {
  const docs = await loadCorpus();
  const corpus = new Set();
  for (const d of docs) for (const b of d.blocks) for (const s of shingles(b)) corpus.add(s);

  const test = selfTest(docs, corpus);
  const failures = [];
  if (!test.ok) failures.push("detector self-test failed", ...test.lines);

  let checked = 0;
  let worst = { score: 0, page: "-", text: "" };
  for (const [p, pg] of pages) {
    if (pg.status !== 200 || !pg.html) continue;
    const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(pg.html)?.[1] ?? pg.html;
    for (const block of textBlocks(main)) {
      checked++;
      const score = containment(block, corpus);
      if (score > worst.score) worst = { score, page: p, text: block };
      if (score >= THRESHOLD) failures.push(`${p}: ${score.toFixed(2)} overlap: "${block.slice(0, 100)}..."`);
    }
  }
  const summary =
    `${checked} blocks vs ${docs.length} telju.de/blog posts (${corpus.size} shingles), ` +
    `${SHINGLE}-word shingle containment, threshold ${THRESHOLD.toFixed(2)}, highest ${worst.score.toFixed(2)} on ${worst.page}; ` +
    `self-test ${test.ok ? "fired as expected" : "FAILED"}`;
  return { ok: failures.length === 0, summary, failures, selfTest: test.lines };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  if (arg === "--self-test") {
    const docs = await loadCorpus();
    const corpus = new Set();
    for (const d of docs) for (const b of d.blocks) for (const s of shingles(b)) corpus.add(s);
    const t = selfTest(docs, corpus);
    console.log(`${t.ok ? "PASS" : "FAIL"}  similarity self-test (threshold ${THRESHOLD})`);
    for (const l of t.lines) console.log(`      ${l}`);
    process.exit(t.ok ? 0 : 1);
  }
  if (!arg) {
    console.error("usage: node scripts/similarity.mjs <base-url of a running build> | --self-test");
    process.exit(2);
  }
  const { pages } = await crawl({ base: arg });
  const r = await checkSimilarity(pages);
  console.log(`${r.ok ? "PASS" : "FAIL"}  similarity: ${r.summary}`);
  for (const f of r.failures) console.log(`      - ${f}`);
  process.exit(r.ok ? 0 : 1);
}
