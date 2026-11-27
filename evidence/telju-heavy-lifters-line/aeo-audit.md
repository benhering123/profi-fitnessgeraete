# AEO audit: /telju-heavy-lifters-line

Tool: mcp__aeo-analyzer__aeo_audit on http://localhost:3417/telju-heavy-lifters-line (SHOW_DRAFTS=1 next dev), 26.11.2026.

| Category | Score |
|---|---|
| Overall | 52/100 |
| Content Quality | 24/40 (direct answers 4, factual density 8, structured formatting 4, comprehensiveness 8) |
| Authority Signals | 9/25 |
| Technical Access | 15/20 (AI bot access 8/8, schema 2/6, performance 5/6) |
| Freshness | 4/15 |

Notes:
- Same local-environment depression as the template post: the draft is noindex by design, the tool does not parse the React-rendered JSON-LD (page emits BlogPosting, BreadcrumbList, FAQPage; verified by parsing the HTML), and freshness ignores the <time> element in the byline.
- Direct answers: every H2 opens with a Layer 1 answer sentence that passed the gate; the tool's heuristic looks for "X ist definiert als" patterns. Not changed, to keep the gated text.
- Authority: author page /autor/jay-whey and /ueber-uns are linked from the byline and body; Organization schema lives on home and About (SPEC). No fabricated credentials added.
- Recommendations not applied: author credentials near the byline (no sourced credentials), more external citations (SPEC caps outbound at 1–3; post has Wikipedia + telju.de).
