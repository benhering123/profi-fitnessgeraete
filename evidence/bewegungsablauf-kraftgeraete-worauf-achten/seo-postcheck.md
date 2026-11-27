# SEO post-check (seo-geo-mastery + mcp__seo-analyzer__seo_audit), 27.11.2026

seo_audit on the local SHOW_DRAFTS=1 render: 85/100, 23 pass, 2 warn, 2 fail.
- Fail HTTPS and fail noindex: local dev server and draft preview, both expected; production serves HTTPS and drops noindex when draft=false.
- Warn title 48 characters: kept. Content-map title, keyword-first; padding to 50 adds filler.
- Warn first images lazy: first image sits after the first H2 answer block and its Layer 2, below the first mobile viewport; same pattern as the template post.

Checks against the plan:
- Title ≤ 60 (48), meta description 152 characters (≤ 155); keyword in title, at H1 start, in sentence 1 and the description.
- One H1, 7 content H2 + FAQ H2 (+ "Weiterlesen" from layout), H3s only in the FAQ, no skipped levels.
- Schema: BlogPosting, BreadcrumbList, FAQPage (5 Q&A) from PostLayout; valid JSON-LD per analyzer. HowTo not added (template has no HowTo support; procedural section is a test routine).
- Canonical on the IDN host; OG title, description, image present.
- Internal links in body: 3 of 3 link-map anchors, exact text, plus "Haltbarkeit einschätzen" to /haltbarkeit-fitnessgeraete. Related block: wartung, kaufen, haltbarkeit (link-map order).
- Outbound authoritative: 3, new tab, rel=noopener (PubMed 21474701, Wikipedia Arthur Jones (inventor), Wikipedia Flaschenzug).
- Images: 5, all from public/img, manifest alt text, width/height, lazy. One image per about 420 prose words (slightly above the 300–400 target; the remaining unused profi images do not fit the topic).
