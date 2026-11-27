// Post index and route visibility, read from disk at build time.
//
// Posts live in content/posts/*.mdx and serve flat URLs (/<slug>). Each file
// exports `meta` with its slug; `draft: true` keeps a post out of the
// production build, the sitemap and every related-posts block. Setting
// SHOW_DRAFTS=1 (local preview only) renders drafts, marked noindex.

import fs from "node:fs";
import path from "node:path";

export type RelatedRef = { slug: string; title: string };

export type PostMeta = {
  slug: string;
  /** <title> tag. */
  title: string;
  /** Visible H1. */
  headline: string;
  description: string;
  /** Last breadcrumb label. */
  crumb: string;
  published: string; // ISO date
  modified?: string; // ISO date
  draft?: boolean;
  /** Site-relative lead image for BlogPosting, e.g. /img/x.webp. */
  image?: string;
  keywords?: string[];
  /** Related posts in link-map order; titles are copied so planned posts can be named. */
  related: RelatedRef[];
};

/** FAQ entry as written in MDX: one question, one or more answer paragraphs. */
export type PostFaq = { q: string; a: string[] };

export type PostModule = {
  default: React.ComponentType<{ components?: Record<string, unknown> }>;
  meta: PostMeta;
  faq?: PostFaq[];
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const PAGES_DIR = path.join(process.cwd(), "content", "pages");
const APP_DIR = path.join(process.cwd(), "app");

export function showDrafts(): boolean {
  return process.env.SHOW_DRAFTS === "1";
}

type IndexEntry = { file: string; slug: string; draft: boolean; modified?: string };

/** Cheap source scan of content/posts/*.mdx (slug, draft flag, modified date). */
export function postIndex(): IndexEntry[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const src = fs.readFileSync(path.join(POSTS_DIR, f), "utf8");
      const slug = /slug:\s*["']([^"']+)["']/.exec(src)?.[1];
      if (!slug) throw new Error(`content/posts/${f}: export const meta = { slug, ... } is missing`);
      return {
        file: f,
        slug,
        draft: /draft:\s*true\b/.test(src),
        modified: /modified:\s*["'](\d{4}-\d{2}-\d{2})["']/.exec(src)?.[1],
      };
    });
}

/** Posts a visitor can open: published ones, plus drafts when SHOW_DRAFTS=1. */
export function visiblePosts(): IndexEntry[] {
  return postIndex().filter((p) => !p.draft || showDrafts());
}

/** Loads the MDX module of every visible post, keyed by slug. */
export async function loadPosts(): Promise<Map<string, PostModule>> {
  const posts = new Map<string, PostModule>();
  for (const entry of visiblePosts()) {
    const mod = (await import(`@/content/posts/${entry.file.replace(/\.mdx$/, "")}.mdx`)) as PostModule;
    if (mod.meta?.slug !== entry.slug) throw new Error(`content/posts/${entry.file}: meta.slug could not be read`);
    if (posts.has(entry.slug)) throw new Error(`content/posts/${entry.file}: slug "${entry.slug}" is used twice`);
    posts.set(entry.slug, mod);
  }
  return posts;
}

let routes: Set<string> | null = null;

/**
 * Every route a visitor can open in this build: static app routes, the slugs of
 * content/pages/*.mdx and the visible posts. Links to anything else render as text.
 */
export function publishedRoutes(): Set<string> {
  if (routes) return routes;
  const found = new Set<string>(["/"]);
  const walk = (dir: string, prefix: string) => {
    for (const entry of fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })) {
      if (!entry.isDirectory() || /^[_[(.]/.test(entry.name)) continue;
      const route = `${prefix}/${entry.name}`;
      const full = path.join(/*turbopackIgnore: true*/ dir, entry.name);
      if (fs.readdirSync(/*turbopackIgnore: true*/ full).some((f) => /^page\.(tsx|ts|jsx|js|mdx)$/.test(f))) found.add(route);
      walk(full, route);
    }
  };
  walk(APP_DIR, "");
  for (const file of fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mdx"))) {
    const slug = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(PAGES_DIR, file), "utf8"))?.[1];
    if (slug) found.add(`/${slug}`);
  }
  for (const post of visiblePosts()) found.add(`/${post.slug}`);
  routes = found;
  return found;
}

/** Route part of an internal href: no query, no hash, no trailing slash. */
export function routeOf(href: string): string {
  return href.replace(/[?#].*$/, "").replace(/(.)\/$/, "$1") || "/";
}

export function isPublished(href: string): boolean {
  return publishedRoutes().has(routeOf(href));
}
