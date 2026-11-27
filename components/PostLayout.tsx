import type { ReactNode } from "react";
import { Byline } from "@/app/_components/byline";
import type { PostFaq, PostMeta } from "@/lib/posts";
import { blogPosting, breadcrumbs, faqPage, graph, JAY_WHEY } from "@/lib/schema";
import { RelatedPosts } from "./RelatedPosts";

// Frame of every post: JSON-LD (BlogPosting, BreadcrumbList, FAQPage when the
// post has an FAQ), breadcrumbs through the hub page, H1, byline row with the
// operator line, the MDX body and the related-posts block.

const HUB = { name: "Profi-Fitnessgeräte", path: "/profi-fitnessgeraete" };

export function PostLayout({ meta, faq, children }: { meta: PostMeta; faq?: PostFaq[]; children: ReactNode }) {
  const path = `/${meta.slug}`;
  const trail = [{ name: "Startseite", path: "/" }, HUB, { name: meta.crumb, path }];
  const nodes = [
    blogPosting({
      path,
      headline: meta.headline,
      description: meta.description,
      datePublished: meta.published,
      dateModified: meta.modified ?? meta.published,
      author: JAY_WHEY,
      image: meta.image,
      keywords: meta.keywords,
    }),
    breadcrumbs(trail),
  ];
  if (faq?.length) nodes.push(faqPage(faq.map((f) => ({ q: f.q, a: f.a.join(" ") }))));

  return (
    <article className="flat post">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(...nodes) }} />
      <style href="post-layout" precedence="default">
        {CSS}
      </style>
      <nav className="flat__crumbs" aria-label="Brotkrumen">
        <ol>
          <li>
            <a href="/">Startseite</a>
          </li>
          <li>
            <a href={HUB.path}>{HUB.name}</a>
          </li>
          <li aria-current="page">{meta.crumb}</li>
        </ol>
      </nav>
      {meta.draft && (
        <p className="post__draft" role="note">
          Entwurf. Diese Vorschau erscheint nur mit SHOW_DRAFTS=1 und ist für Suchmaschinen gesperrt.
        </p>
      )}
      <h1 className="lead">{meta.headline}</h1>
      <Byline author={JAY_WHEY.name} date={meta.modified ?? meta.published} />
      <div className="body">{children}</div>
      <RelatedPosts items={meta.related} />
    </article>
  );
}

// Post-scoped styles; the shared body styles (.flat .body, .fig, .faq, .cta) live with the flat route.
const CSS = `
.post__draft { margin: 0; padding: 8px var(--pad); border-bottom: 1px solid var(--violet); background: var(--violet-tint);
  font-family: var(--mono); font-size: 0.75rem; color: var(--violet); }
.flat .unpub { text-decoration: underline dotted var(--hair); text-underline-offset: 3px; }
.rel { margin: 0 var(--pad) clamp(28px, 4vw, 48px); border-top: 2px solid var(--rule); }
.rel__h { margin: 0; padding: 12px 0 10px; font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.02em; color: var(--violet); }
.rel__list { list-style: none; margin: 0; padding: 0; counter-reset: rel; }
.rel__list li { counter-increment: rel; display: grid; grid-template-columns: 2.5rem minmax(0, 1fr); column-gap: 12px;
  padding: 10px 0; border-top: 1px solid var(--hair); font-size: 1.0625rem; font-weight: 600; line-height: 1.35; }
.rel__list li::before { content: counter(rel, decimal-leading-zero); font-family: var(--mono); font-size: 0.75rem; font-weight: 400; color: var(--violet); padding-top: 0.25em; }
.rel__list a { display: inline-block; padding: 2px 0; }
.rel__off { color: var(--ink-2); }
.rel__state { grid-column: 2; font-family: var(--mono); font-size: 0.6875rem; font-weight: 400; color: var(--ink-2); }
`;
