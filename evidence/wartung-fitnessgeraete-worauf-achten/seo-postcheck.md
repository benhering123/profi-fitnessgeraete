# SEO post-check (seo-geo-mastery + mcp__seo-analyzer__seo_audit), 26.11.2026

seo_audit on the local SHOW_DRAFTS=1 render: 85/100, 23 pass, 2 warn, 2 fail.
- Fail HTTPS and fail noindex: local dev server and draft preview, both expected; production serves HTTPS and drops noindex when draft=false.
- Warn title 42 characters: kept. The title is the content-map title, keyword-first ("Wartung von Fitnessgeräten: worauf achten?"); extending it only to reach 50 would add filler.
- Warn first images lazy: the first image sits below the first H2 answer block, not in the first viewport on mobile; same pattern as the template post.

Checks against the plan:
- Title ≤ 60 (42), meta description 152 characters (≤ 155), keyword in title, H1 start, first sentence, description.
- One H1, 8 content H2 + FAQ H2 (+ "Weiterlesen"), H3s only under H2s, no skipped levels.
- Schema: BlogPosting, BreadcrumbList, FAQPage (5 Q&A) from PostLayout; validated by the analyzer as valid JSON-LD.
- Canonical set to the IDN host; OG title, description, image present.
- Internal links in body: 4 of 4 link-map anchors, exact text. Outbound authoritative: 2 (Wikipedia Instandhaltung, Verkehrssicherungspflicht). Competitor sources via Refs with rel="nofollow noopener", target _blank; telju.de sources followed.
