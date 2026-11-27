# AEO audit (local): /profi-cardiogeraete-vergleich

Tool: mcp__aeo-analyzer__aeo_audit against http://localhost:3471/profi-cardiogeraete-vergleich (SHOW_DRAFTS=1 dev server), 27.11.2026. Run twice; the second run followed adding article:published_time / modified_time / author meta. Both runs: 57/100.

| Category | Score |
|---|---|
| Content Quality | 25/40 (direct answers 4/10, factual density 7/10, structure 4/10, comprehensiveness 10/10) |
| Authority Signals | 13/25 (author 3/8, citations 7/8, E-E-A-T 3/9) |
| Technical Access | 15/20 (AI bots 8/8, schema 2/6, performance 5/6) |
| Freshness | 4/15 |

Reading of the result:
- The score is depressed by the local environment. The draft carries `robots: noindex, nofollow` (by design for SHOW_DRAFTS previews), the tool reports "No robots.txt found" although http://localhost:3471/robots.txt answers 200, and it scores schema 2/6 although the page emits BlogPosting, BreadcrumbList, FAQPage, ItemList, Organization, Person and WebSite JSON-LD (React renders the scripts in the body, which the tool appears not to parse). Freshness ignores the <time> elements and the article:* meta.
- Direct answers / definition pattern: every H2 opens with a gated Layer 1 block that answers in sentence 1 (gate-results.md); H2-1 is a definition ("Profi-Cardiogeräte sind Cardiogeräte, die ..."). No change.
- Author credentials and first-hand experience: the author page (/autor/jay-whey) and the operator disclosure exist site-wide; credentials beyond that are not in the fact base and are not invented. No change.
- Re-run after publishing on the real domain; the money page has no local AEO baseline to compare against.
