import type { Metadata } from "next";
import type { ComponentProps } from "react";
import * as UeberUns from "@/content/ueber-uns.mdx";
import { Byline } from "../_components/byline";
import { breadcrumbs, faqPage, graph, organization, person, JAY_WHEY, type Faq } from "@/lib/schema";

// Last content change of this page (including content/ueber-uns.mdx) (git log -1 --format=%cs). Shown in the byline
// and read by app/sitemap.ts as lastModified; update it whenever the text changes.
const MODIFIED = "2026-11-30";

const Content = UeberUns.default;
const faq = (UeberUns as unknown as { faq: Faq[] }).faq;

export const metadata: Metadata = {
  title: "Über uns: Telju Fitness, Hersteller gewerblicher Fitnessgeräte",
  description:
    "Wer profi-fitnessgeräte.de betreibt: Telju Fitness, Hersteller gewerblicher Fitnessgeräte seit 1985. Produktlinien, Garantie je Bauteil, Team, Ablauf und alle Fakten mit Stand.",
  alternates: { canonical: "/ueber-uns" },
};

// External links open in a new tab; internal links stay as plain anchors.
function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (/^https?:\/\//.test(href)) {
    return <a href={href} target="_blank" rel="noopener" {...rest} />;
  }
  return <a href={href} {...rest} />;
}

export default function UeberUnsPage() {
  const jsonLd = graph(
    organization(),
    person(JAY_WHEY),
    faqPage(faq),
    breadcrumbs([
      { name: "Startseite", path: "/" },
      { name: "Über uns", path: "/ueber-uns" },
    ]),
  );

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <style href="ueber-uns" precedence="default">{CSS}</style>
      <nav className="crumbs" aria-label="Brotkrumen">
        <ol>
          <li>
            <a href="/">Startseite</a>
          </li>
          <li aria-current="page">Über uns</li>
        </ol>
      </nav>
      <h1 className="lead">Über uns: Telju Fitness, Hersteller gewerblicher Fitnessgeräte</h1>
      <Byline author="Jay Whey" date={MODIFIED} />
      <div className="body about">
        <Content components={{ a: A }} />
      </div>
    </article>
  );
}

// Page-scoped styles. Kept here because globals.css belongs to the site shell.
const CSS = `
.crumbs ol { list-style: none; margin: 0; padding: 8px var(--pad); display: flex; flex-wrap: wrap; gap: 4px 10px;
  font-size: 0.8125rem; color: var(--ink-2); border-bottom: 1px solid var(--hair); }
.crumbs li + li::before { content: "/"; margin-right: 10px; color: var(--hair); }
.about { padding-bottom: clamp(28px, 4vw, 48px); }
.about > h2 { margin-top: clamp(36px, 5vw, 56px); padding-top: clamp(24px, 3vw, 36px); border-top: 2px solid var(--rule); }
.about > p:first-child { font-size: clamp(1.1875rem, 1.05rem + 0.6vw, 1.4375rem); line-height: 1.4; font-weight: 600; max-width: 52ch; }
.about h3 { margin: 28px 0 8px; font-size: 1.125rem; font-weight: 700; line-height: 1.25; display: flex; gap: 10px; align-items: baseline; }
.about h3::before { content: ""; flex: none; width: 8px; height: 8px; background: var(--violet); transform: translateY(-2px); }
.about ul, .about ol { max-width: var(--measure); padding-left: 1.25em; margin: 0 0 1em; }
.about li { margin-bottom: 0.4em; }
.about ol li::marker { font-family: var(--mono); font-size: 0.875em; color: var(--violet); }
.about table { width: 100%; max-width: 640px; border-collapse: collapse; margin: 8px 0 20px; border-top: 2px solid var(--rule); border-bottom: 1px solid var(--rule); }
.about th, .about td { text-align: left; padding: 8px 16px 8px 0; border-bottom: 1px solid var(--hair); vertical-align: top; }
.about thead th { font-size: 0.75rem; font-weight: 500; color: var(--ink-2); border-bottom: 1px solid var(--rule); }
.about td:last-child { font-family: var(--mono); font-size: 0.875rem; white-space: nowrap; }
.facts { margin: 8px 0 0; border-top: 2px solid var(--rule); border-bottom: 1px solid var(--rule); }
.facts > div { display: grid; grid-template-columns: 3.5rem 11rem minmax(0, 1fr); gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--hair); }
.facts > div:last-child { border-bottom: 0; }
.facts > div::before { content: counter(fact, decimal-leading-zero); counter-increment: fact; font-family: var(--mono); font-size: 0.8125rem; color: var(--violet); padding-top: 0.2em; }
.facts { counter-reset: fact; }
.facts dt { font-weight: 700; }
.facts dd { margin: 0; max-width: var(--measure); }
.facts .src { display: block; margin-top: 4px; font-size: 0.8125rem; color: var(--ink-2); }
.about tbody th { font-weight: 500; }
.sr-cap { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.about .qa { max-width: var(--measure); border-bottom: 1px solid var(--hair); padding-bottom: 4px; }
.about .qa:first-of-type { border-top: 1px solid var(--rule); }
.about .qa h3 { margin-top: 16px; }
.about .note { margin-top: 12px; font-size: 0.875rem; }
@media (max-width: 760px) {
  .facts > div { grid-template-columns: 2.5rem minmax(0, 1fr); gap: 4px 12px; }
  .facts dd { grid-column: 2; }
  .about td:last-child { white-space: normal; }
}
`;
