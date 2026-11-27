# AEO audit: /wartung-fitnessgeraete-worauf-achten

Tool: mcp__aeo-analyzer__aeo_audit against http://localhost:3417/wartung-fitnessgeraete-worauf-achten (SHOW_DRAFTS=1 dev server), 26.11.2026 local run.

Overall: 55/100. Content Quality 24/40 (direct answers 4/10, factual density 6/10, structured formatting 4/10, comprehensiveness 10/10). Authority 12/25 (author 3/8, citations 7/8, E-E-A-T 2/9). Technical 15/20 (bot access 8/8, schema 2/6, performance 5/6). Freshness 4/15.

Reading: in line with the template post (57) and the sibling worauf-achten post (57). The same local-environment effects apply: the draft is noindex by design, React renders the JSON-LD in the body and the tool scores schema 2/6 although the page emits BlogPosting, BreadcrumbList and FAQPage, and freshness ignores <time> and article:* meta. Author, About and Organization signals live in the layout (byline, /autor/jay-whey, /ueber-uns), outside this post's files. The sibling post showed that adding a bullet list under H2-1 does not move the score, so no copy was changed for the tool.
Every H2 opens with a gated answer sentence (gate-results.json), which the tool's "direct answers" heuristic does not detect.
