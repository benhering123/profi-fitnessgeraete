import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ComponentProps, ComponentType } from "react";
import { notFound } from "next/navigation";
import { breadcrumbs, graph } from "@/lib/schema";

// Flat routes (/<slug>) served from content/pages/*.mdx. Each file exports
// `meta` with its URL slug, so the file name and the URL may differ
// (content/pages/money.mdx serves /profi-fitnessgeraete).

type PageMeta = { slug: string; title: string; description: string; crumb: string };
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
  return [...(await loadPages()).keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = (await loadPages()).get((await params).slug);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/${page.meta.slug}` },
  };
}

// External links open in a new tab; internal links stay as plain anchors.
function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (/^https?:\/\//.test(href)) return <a href={href} target="_blank" rel="noopener" {...rest} />;
  return <a href={href} {...rest} />;
}

export default async function FlatPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = (await loadPages()).get((await params).slug);
  if (!page) notFound();
  const { default: Content, meta } = page;
  const jsonLd = graph(
    breadcrumbs([
      { name: "Startseite", path: "/" },
      { name: meta.crumb, path: `/${meta.slug}` },
    ]),
  );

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
      <Content components={{ a: A }} />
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
`;
