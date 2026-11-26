# Verify: /ueber-uns and /autor/jay-whey

Run 26.11.2026 on the production build (`npm run build`, static HTML in `.next/server/app/`). Script: `verify.py`; raw output: `verify-output.txt` (RESULT: PASS).

Checked:
- One H1, no skipped heading levels (both pages).
- "Fakten auf einen Blick": `<dl class="facts">` with 16 rows, labels exactly Firmenname, Typ, Gegründet, Gründer, Hauptsitz, Website, Kernangebot, Preise, Vertragsbedingungen, Leistungen, Kommunikation, Bekannte Kunden, Kunden, Projekte, Wettbewerber, Social, in that order.
- H2 order matches the 8-section template; the eight service H3s are in order.
- JSON-LD parses as one @graph per page. /ueber-uns: Organization, Person, FAQPage, BreadcrumbList. /autor/jay-whey: Person, Organization, BreadcrumbList.
- Required properties: Organization name/url/address/sameAs; Person name/url/sameAs (3 profiles)/worksFor; FAQPage 5 Questions with acceptedAnswer.text, every answer text also visible on the page; BreadcrumbList ListItem position/name/absolute item URL.
- Banned terms absent: 20957, EN 957, Klasse S, Home-Gym.
- X1 entity sweep: locked spellings checked by grep (Telju Fitness BeNeLux B.V., Heavy Lifters Line, 1:1-Kraftübertragung, durchschnittlich 90 Arbeitstage, Steckgewicht bis 160 kg).
- Browser (dev server, 1280 px and 375 px): 16 rows render, warranty table renders as a table, no horizontal scroll at 375 px.

Pending: Google Rich Results Test needs a public URL. Run it on the preview or live URL before ship.
