# AEO audit: /telju-produktion-und-qualitaet

Tool: mcp__aeo-analyzer__aeo_audit on http://localhost:3461/telju-produktion-und-qualitaet (SHOW_DRAFTS=1 next dev), 27.11.2026. Run twice (before and after adding the numbered 4-step list in section 7); same result both times.

| Category | Score |
|---|---|
| Overall | 53/100 |
| Content Quality | 24/40 (direct answers 4, factual density 7, structured formatting 4, comprehensiveness 9) |
| Authority Signals | 10/25 (author 3, citations 5, E-E-A-T 2) |
| Technical Access | 15/20 (AI bot access 8/8, schema 2/6, performance 5/6) |
| Freshness | 4/15 |

Notes:
- Same local-environment depression as the sister posts (template 52, heavy-lifters 52): the draft is noindex by design, the tool does not read the React-rendered JSON-LD (the page emits BlogPosting, BreadcrumbList, FAQPage; verified by parsing the HTML), and freshness ignores the <time> element in the byline.
- Direct answers: every H2 opens with a gated Layer 1 answer sentence; the tool looks for "X ist definiert als" patterns. Not changed, to keep the gated text.
- Applied: numbered 4-step list in section 7 (structured formatting).
- Not applied: author credentials (none sourced), first-hand case studies (none needed; no invented testimonials), About/Organization (exist sitewide per SPEC).
