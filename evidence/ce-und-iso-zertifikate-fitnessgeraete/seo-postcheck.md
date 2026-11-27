# SEO post-check (seo-geo-mastery + mcp__seo-analyzer__seo_audit), 27.11.2026

seo_audit on the local SHOW_DRAFTS=1 render: 81/100, 22 pass, 3 warn, 2 fail.
- Fail HTTPS and fail noindex: local dev server and draft preview, both expected.
- Warn title 43 characters: kept; content-map title, keyword-first.
- Warn H1 76 characters: kept; content-map H1, keyword-first.
- Warn first images lazy: first image sits below the first answer block, same pattern as the sibling posts.

Checks against the plan:
- Title ≤ 60 (43), meta description 148 characters (≤ 155); keyword in title, H1 start, first sentence, description.
- One H1, 7 content H2 + FAQ H2 (+ related block), H3s only under H2s.
- Schema: BlogPosting, BreadcrumbList, FAQPage (5 Q&A), valid JSON-LD.
- Internal in-body links: 4 of 4 link-map anchors, exact text (2 targets not yet written, render as text via SmartLink).
- Outbound authoritative: 3 (Your Europe CE page, iso.org ISO 20957-1:2024, Wikipedia ISO 9001). Panatta sources via Refs with rel="nofollow noopener"; telju.de/ueber-uns followed.
