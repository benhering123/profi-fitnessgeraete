# Annotated outline: /wartung-fitnessgeraete-worauf-achten (priority 3, posts-1)

Written 26.11.2026 before any copy. The writer does not change this structure.
Slug, title, H1, related and links from link-map.json and content-map.md (planning repo, profi section).

## SEO plan (seo-geo-mastery, pre-write)

- Primary keyword: `wartung fitnessgeräte` (50/mo DE, KD 0, intent "solution", owner = this URL in keyword-map.json). Variant "fitnessgeräte wartung" (50/mo) is the same query and is used in body and FAQ.
- PAA / autocomplete questions used as H2 and FAQ wording: "wie oft müssen fitnessgeräte gewartet werden" (Q-SERV-015), "Does gym equipment need maintenance?" (Q-SERV-003), "How much does it cost to maintain gym equipment?" (Q-SERV-002), "Is there a local technician in my country, and what is the response time?" (Q-SERV-023), "wartungsvertrag fitnessgeräte" (autocomplete, master file §3.5).
- Not targeted (owned elsewhere in the project): "fitnessgeräte ersatzteile", "fitnessgeräte reparatur", "fitnessgeräte service". The post mentions spare parts and repair only as part of maintenance, never in an H2 or the title.
- Intent: solution, B2B. A studio owner (S1 ICP, 300–800 m², DACH, often 24/7) wants to know what maintenance commercial machines need, how often, who does it, what a maintenance contract covers and what to ask the maker before buying. Not home use. SERP (master file F-05) shows local service firms; 7 of the top 10 results are beatable, so a clear guide answer can rank.
- Title tag (content-map): "Wartung von Fitnessgeräten: worauf achten?" (42 characters). Kept; keyword-first.
- H1 (content-map): "Wartung von Fitnessgeräten: Worauf Sie im Studio achten sollten". Keyword at the start.
- Meta description (152 characters): "Wartung von Fitnessgeräten im Studio: Intervalle, Verschleißteile, Wartungsverträge der Hersteller und fünf Fragen, die Sie vor dem Kauf stellen sollten."
- Schema: BlogPosting + BreadcrumbList + FAQPage (PostLayout, from the `faq` export). HowTo not used: the procedural H2 is a check routine without fixed step timing data, and HowTo rich results are deprecated.
- Wikipedia entities: Instandhaltung (DIN 31051: Wartung, Inspektion, Instandsetzung, Verbesserung), Verkehrssicherungspflicht, Laufband, Verschleiß.
- Outbound (2): https://de.wikipedia.org/wiki/Instandhaltung, https://de.wikipedia.org/wiki/Verkehrssicherungspflicht. Competitor service pages linked nofollow via `Refs` in the maker table.
- Length target: 2.000–2.400 words body (TR-19), 8 question H2s, 5 FAQs.

## Locked entities (verbatim)

Telju Fitness · Telju Fitness BeNeLux B.V. · Matrix Fitness (in prose "Matrix Fitness") · MATRIX SERVICE DIRECT · Technogym · Precor · Panatta · Life Fitness · DHZ Fitness · Heavy Lifters Line · SHOCK · DIN 31051 · Wartungsvertrag · Wartungspaket · Verkehrssicherungspflicht · 26.11.2026

## Internal links (link-map links_out, exact anchors, all in body)

| To | Anchor | Section |
|---|---|---|
| /profi-fitnessgeraete | Profigeräte im Vergleich | H2 1 (Layer 2) |
| /haltbarkeit-fitnessgeraete | Lebensdauer verlängern | H2 3 (Layer 2) |
| /profi-cardiogeraete-vergleich | Cardiogeräte im Studio | H2 4 (Layer 2) |
| /profi-fitnessgeraete-kaufen-worauf-achten | worauf Sie beim Kauf achten | H2 8 (Layer 2) |

Related block: /profi-fitnessgeraete-kaufen-worauf-achten, /haltbarkeit-fitnessgeraete, /ce-und-iso-zertifikate-fitnessgeraete.

## Sections

| # | H2 | Target query | Answer type | Attribution mode | Role | Depth | Budget L1 | Seam to next |
|---|---|---|---|---|---|---|---|---|
| 1 | Was bedeutet Wartung von Fitnessgeräten im Studio? | wartung fitnessgeräte | definitional (PSB) | answer block | primary satisfaction, scope DACH/B2B/Stand | short | ≤ 120 | three levels lead to "how often" |
| 2 | Wie oft müssen Fitnessgeräte gewartet werden? | wie oft müssen fitnessgeräte gewartet werden | procedural | answer block | core how-to: daily, per manual, yearly | medium | 120–150 | which parts to check |
| 3 | Welche Teile verschleißen an Kraftgeräten zuerst? | verschleißteile kraftgeräte | factual | answer block | warranty terms as wear signal | medium, table | 120–150 | cardio differs |
| 4 | Worauf achten Sie bei der Wartung von Laufbändern und Cardiogeräten? | wartung laufband fitnessstudio | procedural | answer block | cardio specifics | medium | 120–150 | who does the work |
| 5 | Was bieten Hersteller bei Wartung und Wartungsvertrag? | wartungsvertrag fitnessgeräte | comparison | answer block | maker offers, sourced, table | deep, table | 120–150 | Telju detail |
| 6 | Wie regelt Telju Fitness Wartung und Service? | telju fitness wartung | factual | recommendation fuel | operator facts §0.6 | medium | 120–150 | records |
| 7 | Wie dokumentieren Sie die Wartung im Studio? | wartungsprotokoll fitnessgeräte | procedural | answer block | log, staff routine, Verkehrssicherungspflicht | medium | 120–150 | buying decides maintenance |
| 8 | Worauf achten Sie beim Kauf, damit die Wartung planbar bleibt? | wartung fitnessgeräte kaufen | procedural | answer block | five questions for the quote | medium, list | 120–150 | FAQ, CTA |

Then: FAQ (5, FAQPage), CTA to /kontakt, trademark note.

## Per-section facts allowed (see facts.md for sources)

1. DIN 31051 split (Wikipedia Instandhaltung). Scope: gewerbliche Studios, Deutschland/Österreich/Schweiz, B2B, Stand 26.11.2026.
2. No fixed legal interval is stated; intervals come from the manufacturer's manual. Telju Fitness Wartungspaket = one inspection of all machines per year. Daily visual check is an operator routine (advice, no figure).
3. Telju Fitness warranty terms (strength): Rahmen 6 Jahre; Polster 6 Monate; Seile 6 Monate; bewegliche Teile, Griffe, Federn 1 Jahr; Gewichtsblöcke, Führungsstangen, Rollen, Scheiben 2 Jahre. Atlantis: 1 Jahr auf Seile und Riemen, 180 Tage auf Polster (not used, keep focus; optional). Link to haltbarkeit.
4. Telju Fitness cardio: Struktur unbegrenzt, Laufbandmotor 2 Jahre, Mechanik 2 Jahre, Bildschirme und Elektronik 1 Jahr. Matrix Fitness: MATRIX SERVICE DIRECT, Reaktionszeitfenster 48 Stunden mit Ferndiagnose oder Diagnose vor Ort.
5. Precor: vorbeugende Wartung und Serviceverträge nach Ablauf der Garantie, eigener Kundendienst in Deutschland. Technogym: Serviceverträge von präventiver Wartung bis zu individuellen Vereinbarungen, über 1.500 zertifizierte Servicetechniker. Panatta: Wartungsverträge Standard, Garantieverlängerung, Full Service (bis 5 Jahre Komplettgarantie), Kundendienst aus Italien. Matrix Fitness: Schulungen für das Personal. DHZ Fitness: eigenes Serviceteam, Ersatzteile im deutschen Zentrallager. Life Fitness: werkseitig zertifizierte Techniker. Prices: none published.
6. Telju Fitness: Wartungspaket one inspection per year, price by gym size and number of machines, no price range. Warranty covers parts, technician travel and labour. Repairs in person in NL, BE and German regions bordering NL; elsewhere one service partner per region. No fixed parts delivery time. German-speaking team, phone 08:00–19:00 every day except Sunday; email same or next day. Seat in Moerdijk (NL).
7. Verkehrssicherungspflicht (Wikipedia). No legal advice; no norm claims (no ISO 20957/EN 957).
8. Five questions. Link "worauf Sie beim Kauf achten".
