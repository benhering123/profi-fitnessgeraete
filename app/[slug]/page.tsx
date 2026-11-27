import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { PostLayout } from "@/components/PostLayout";
import { loadPosts, showDrafts } from "@/lib/posts";
import { breadcrumbs, graph, JAY_WHEY, pageDoc } from "@/lib/schema";

// Flat routes (/<slug>) served from content/pages/*.mdx and content/posts/*.mdx.
// Each file exports `meta` with its URL slug, so the file name and the URL may
// differ (content/pages/money.mdx serves /profi-fitnessgeraete). Draft posts are
// only routed when SHOW_DRAFTS=1; otherwise they are not built and answer 404.

type PageMeta = {
  slug: string;
  title: string;
  description: string;
  crumb: string;
  /** Visible H1; falls back to the title. */
  headline?: string;
  /** "WebPage" for the money page, "Article" (default) for posts. */
  type?: "WebPage" | "Article";
  published?: string; // ISO date
  modified?: string; // ISO date
};
type PageModule = { default: ComponentType<{ components?: Record<string, unknown> }>; meta: PageMeta };

const PAGES_DIR = path.join(process.cwd(), "content", "pages");

async function loadPages(): Promise<Map<string, PageModule>> {
  const files = fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith(".mdx"));
  const pages = new Map<string, PageModule>();
  for (const file of files) {
    const mod = (await import(`@/content/pages/${file.replace(/\.mdx$/, "")}.mdx`)) as PageModule;
    if (!mod.meta?.slug) throw new Error(`content/pages/${file}: export const meta = { slug, ... } is missing`);
    if (pages.has(mod.meta.slug)) throw new Error(`content/pages/${file}: slug "${mod.meta.slug}" is used twice`);
    pages.set(mod.meta.slug, mod);
  }
  return pages;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const pages = [...(await loadPages()).keys()];
  const posts = [...(await loadPosts()).keys()];
  const clash = posts.find((slug) => pages.includes(slug));
  if (clash) throw new Error(`slug "${clash}" is used by a page and a post`);
  return [...pages, ...posts].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const post = (await loadPosts()).get(slug);
  if (post) {
    const { meta } = post;
    return {
      title: meta.title,
      description: meta.description,
      alternates: { canonical: `/${meta.slug}` },
      openGraph: {
        type: "article",
        title: meta.title,
        description: meta.description,
        url: `/${meta.slug}`,
        publishedTime: meta.published,
        modifiedTime: meta.modified ?? meta.published,
        authors: [JAY_WHEY.name],
        ...(meta.image ? { images: [meta.image] } : {}),
      },
      // A draft is only reachable in a SHOW_DRAFTS=1 preview; keep it out of every index.
      ...(meta.draft ? { robots: { index: false, follow: false } } : {}),
    };
  }
  const page = (await loadPages()).get(slug);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/${page.meta.slug}` },
  };
}

export default async function FlatPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const post = (await loadPosts()).get(slug);
  if (post) {
    if (post.meta.draft && !showDrafts()) notFound();
    const { default: Content, meta, faq } = post;
    return (
      <>
        <style href="flat-page" precedence="default">{CSS}</style>
        <PostLayout meta={meta} faq={faq}>
          <Content />
        </PostLayout>
      </>
    );
  }
  const page = (await loadPages()).get(slug);
  if (!page) notFound();
  const { default: Content, meta } = page;
  const nodes = [
    breadcrumbs([
      { name: "Startseite", path: "/" },
      { name: meta.crumb, path: `/${meta.slug}` },
    ]),
  ];
  if (meta.published) {
    nodes.unshift(
      pageDoc({
        type: meta.type ?? "Article",
        path: `/${meta.slug}`,
        headline: meta.headline ?? meta.title,
        description: meta.description,
        datePublished: meta.published,
        dateModified: meta.modified ?? meta.published,
        author: JAY_WHEY,
      }),
    );
  }
  const jsonLd = graph(...nodes);

  return (
    <article className="flat">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <style href="flat-page" precedence="default">{CSS}</style>
      <nav className="flat__crumbs" aria-label="Brotkrumen">
        <ol>
          <li>
            <a href="/">Startseite</a>
          </li>
          <li aria-current="page">{meta.crumb}</li>
        </ol>
      </nav>
      {/* Links (external new tab, internal route guard) come from mdx-components.tsx. */}
      <Content />
    </article>
  );
}

// Page-scoped styles. Kept here because globals.css belongs to the site shell.
const CSS = `
.flat__crumbs ol { list-style: none; margin: 0; padding: 8px var(--pad); display: flex; flex-wrap: wrap; gap: 4px 10px;
  font-size: 0.8125rem; color: var(--ink-2); border-bottom: 1px solid var(--hair); }
.flat__crumbs li + li::before { content: "/"; margin-right: 10px; color: var(--hair); }
.flat .body { padding-bottom: clamp(28px, 4vw, 48px); }
.flat .body > h2 { margin-top: clamp(36px, 5vw, 56px); padding-top: clamp(24px, 3vw, 36px); border-top: 2px solid var(--rule); }
.flat .body > h3 { margin: 32px 0 10px; font-size: clamp(1.125rem, 1rem + 0.5vw, 1.3125rem); font-weight: 700; line-height: 1.2; }
.flat .body > ul, .flat .body > ol { max-width: var(--measure); margin: 0 0 1.2em; padding-left: 1.3em; font-size: clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem); }
.flat .body > ul li, .flat .body > ol li { margin-bottom: 0.5em; }
.flat .body > ol li::marker { font-family: var(--mono); font-size: 0.875em; color: var(--violet); }
.flat .body .stand { margin: 0; font-family: var(--mono); font-size: 0.75rem; color: var(--ink-2); }
.flat .fig { margin: 24px 0 28px; max-width: 760px; border: 1px solid var(--rule); background: var(--ink); }
.flat .fig--narrow { max-width: 380px; }
.flat .fig img { display: block; width: 100%; height: auto; }
.flat .faq section { max-width: var(--measure); padding: 14px 0 6px; border-top: 1px solid var(--hair); }
.flat .faq section:first-child { border-top: 2px solid var(--rule); }
.flat .faq h3 { margin: 0 0 8px; font-size: 1.0625rem; font-weight: 700; line-height: 1.3; }
.flat .cta { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px; margin: 36px 0 8px; padding: 20px; background: var(--ink); color: var(--on-ink); }
.flat .body .cta p { margin: 0; flex: 1 1 22rem; }
.flat .cta__btn { display: inline-flex; align-items: center; min-height: 44px; padding: 10px 18px; background: var(--violet); color: var(--on-ink);
  font-weight: 700; text-decoration: none; border: 1px solid var(--on-ink); }
.flat .cta__btn:hover { background: var(--on-ink); color: var(--ink); }
.flat .body .tm { margin: 28px 0 0; padding-top: 10px; border-top: 1px solid var(--hair); font-size: 0.75rem; color: var(--ink-2); }
`;
