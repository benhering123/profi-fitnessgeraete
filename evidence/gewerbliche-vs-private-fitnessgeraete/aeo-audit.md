# AEO audit, local dev server (SHOW_DRAFTS=1, port 3472), 2026-11-27

URL: http://localhost:3472/gewerbliche-vs-private-fitnessgeraete
Overall: 60/100. Content 28/40 (direct answers 4, factual density 10, structure 4, comprehensiveness 10). Authority 13/25. Technical 15/20 (schema 2/6). Freshness 4/15.

Notes:
- Freshness, robots.txt and part of the schema score are artefacts of the local dev server (draft date, no robots served on localhost); the page emits BlogPosting, BreadcrumbList, FAQPage and ItemList JSON-LD.
- Direct answers: every H2 opens with an answer-first Layer 1 (see gate-results.json); the analyzer's heuristic looks for "X ist definiert als" patterns, which the house style avoids.
- Author credentials and E-E-A-T come from the shared PostLayout and author page, outside this post's file ownership.
- Audit was run before the DACH-site removal (2026-11-27 rule); that change removed one table column and three sentences and does not affect these categories.
