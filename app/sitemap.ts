import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { postIndex } from "@/lib/posts";
import { SITE_URL } from "@/lib/schema";

// Every static app route, every content/pages/*.mdx slug and every published
// content/posts/*.mdx slug. Drafts never appear, not even in a SHOW_DRAFTS=1
// preview. lastModified is the date the page itself shows: `const MODIFIED` in
// an app/**/page.tsx, `modified` in an MDX file's meta. A page without one fails
// the build; file mtimes and git are not used because Vercel's checkout resets them.

const APP_DIR = path.join(process.cwd(), "app");
const PAGES_DIR = path.join(process.cwd(), "content", "pages");
const POSTS_DIR = path.join(process.cwd(), "content", "posts");

type Entry = { route: string; file: string; modified?: string };

function staticRoutes(dir = APP_DIR, prefix = ""): Entry[] {
  const out: Entry[] = [];
  const page = fs.readdirSync(/*turbopackIgnore: true*/ dir).find((f) => /^page\.(tsx|ts|jsx|js|mdx)$/.test(f));
  if (page) {
    const file = path.join(/*turbopackIgnore: true*/ dir, page);
    const modified = /const MODIFIED = "(\d{4}-\d{2}-\d{2})"/.exec(fs.readFileSync(file, "utf8"))?.[1];
    out.push({ route: prefix || "/", file, modified });
  }
  for (const entry of fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })) {
    if (entry.isDirectory() && !/^[_[(.]/.test(entry.name)) {
      out.push(...staticRoutes(path.join(/*turbopackIgnore: true*/ dir, entry.name), `${prefix}/${entry.name}`));
    }
  }
  return out;
}

function mdxRoutes(): Entry[] {
  return fs
    .readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .flatMap((f) => {
      const file = path.join(PAGES_DIR, f);
      const src = fs.readFileSync(file, "utf8");
      const slug = /slug:\s*["']([^"']+)["']/.exec(src)?.[1];
      const modified = /modified:\s*["'](\d{4}-\d{2}-\d{2})["']/.exec(src)?.[1];
      return slug ? [{ route: `/${slug}`, file, modified }] : [];
    });
}

function postRoutes(): Entry[] {
  return postIndex()
    .filter((p) => !p.draft)
    .map((p) => ({ route: `/${p.slug}`, file: path.join(POSTS_DIR, p.file), modified: p.modified }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes(), ...mdxRoutes(), ...postRoutes()].map((r) => {
    if (!r.modified) throw new Error(`${path.relative(process.cwd(), r.file)}: no last-modified date (MODIFIED constant or meta.modified)`);
    return {
      url: `${SITE_URL}${r.route === "/" ? "" : r.route}`,
      lastModified: r.modified,
    };
  });
}
