# AEO audit (local): /haltbarkeit-fitnessgeraete

Tool: mcp__aeo-analyzer__aeo_audit against http://localhost:3691/haltbarkeit-fitnessgeraete (SHOW_DRAFTS=1 dev server), 27.11.2026. Result: 57/100, the same score as the template and sibling posts.

| Category | Score |
|---|---|
| Content Quality | 26/40 (direct answers 4/10, factual density 8/10, structure 4/10, comprehensiveness 10/10) |
| Authority Signals | 12/25 (author 3/8, citations 7/8, E-E-A-T 2/9) |
| Technical Access | 15/20 (AI bots 8/8, schema 2/6, performance 5/6) |
| Freshness | 4/15 |

Reading of the result:
- The draft carries noindex by design. The tool does not parse the JSON-LD that React renders in the body (the page emits BlogPosting, BreadcrumbList, FAQPage, Organization, Person and WebSite). Freshness ignores <time> and the article meta.
- Direct answers: every H2 opens with a gated Layer 1 block that answers in sentence 1 (gate-results.json). The page already has a numbered list, two tables and an FAQ, so the structure score reads as a tool limitation.
- Author credentials and first-hand experience: the author page and the operator line are site-wide. More would need facts that Ben supplies. No change made.
