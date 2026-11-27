# Facts used: /haltbarkeit-fitnessgeraete

Allowed sources only: data/manufacturers/*.json (field `frame_warranty`, checked 2026-11-25/26) and
~/telju-website/research/TELJU-MASTER-CONTEXT-2026-11-11.md (§0.6 overrides). Every number on the page traces here.

## Lifespan figures

| Fact | Source | Label on page |
|---|---|---|
| No maker data file holds a machine lifespan in years. | data/manufacturers/*.json (no such field, no value mentions one) | "nennen in den hier ausgewerteten Herstellerangaben keine Lebensdauer in Jahren" |
| Studio floor: 10–20 Jahre, kürzer in Hyrox-Studios, länger ohne Sonnenlicht | master TF-WA-11 (FK 23, 48, 2026-10-15) | "Erfahrungswert Telju Fitness" (TR-08). Warranty/Gewährleistung on floors not mentioned (TF-WA-11). |

## Frame warranty (data files, field frame_warranty)

| Maker | Value | Source |
|---|---|---|
| Telju Fitness | 6 Jahre Rahmen und tragende Metallstruktur (Kraft); unbegrenzt Rahmen und Struktur (Cardio) | telju.de/agb |
| Atlantis | 10 Jahre Rahmen, tragende bewegliche Teile, Schweißnähte, Gewichtsscheiben des Stapels; 5 Jahre Rollen, Lager, Bronzebuchsen, Führungsstangen; 1 Jahr Seile, Riemen, Steckstifte, übrige Teile; 180 Tage Polster | atlantisstrength.com/customer-service/warranty |
| DHZ Fitness | 5 Jahre Rahmen und Schweißnähte; Polster 6 Monate; sonstige Komponenten 1 Jahr | dhz-fitness.de/service |
| gym80 | 25 Jahre Rahmen-Stabilität (verbogen/Materialermüdung) und Rahmen-Schweißnaht (SYGNUM und PURE KRAFT); Rahmenfarbe 3 Jahre | gym80 Garantiebestimmung PDFs |
| Gymleco | Lebenslang Stahlrahmen und Schweißteile; 10 Jahre mechanische Teile (Rollen, Griffe, Lager) und PowerBand 300-Serie; 1 Jahr Polster und PowerBand 200-Serie | Gymleco Katalog 2027 S. 11 |
| Life Fitness | 10 Jahre Rahmen aller Life Fitness und Hammer Strength Kraftgeräte; 7 Jahre Rahmen Integrity, Symbio Cardio und Arc Trainer, gültig ab 1. April 2026 | lifefitness.com/de-de warranties |
| Matrix Fitness | nicht angegeben | — |
| Panatta | keine Standardgarantie veröffentlicht; per Servicevertrag bis 5 Jahre oder Full Service 5 Jahre | panattasport.com/de/support |
| Precor | 10 Jahre Rahmen Kraftgeräte (Resolute, Discovery, Vitality, Glutebuilder, Icarian); 7 Jahre Cardio Serien 500 bis 800 | Precor-Warranty-DEU.pdf |
| Prime Fitness | nicht angegeben | — |
| Technogym | nicht angegeben | — |

## Telju Fitness terms (master file)

- Warranty by part, strength (0.6.8, 2026-11-12): Rahmen/Metallstruktur 6 Jahre; Polster 6 Monate; Seile 6 Monate; bewegliche Teile (Gelenke, Buchsen, Schrauben, Lager) 1 Jahr; Griffe 1 Jahr; Federn 1 Jahr; Gewichtsblöcke 2 Jahre; Gewichte/Scheiben 2 Jahre; Führungsstangen 2 Jahre; Umlenkrollen 2 Jahre. Cardio: Struktur unbegrenzt; Laufbandmotor 2 Jahre; Mechanik 2 Jahre; Bildschirme/Elektronik 1 Jahr.
- Warranty covers parts, technician travel and labour (0.6.2 MQ-04).
- Warranty starts at handover; unchanged under 24/7 use except damage by outsiders (TF-WA-04).
- Warranty tied to maintenance; maintenance per manufacturer spec = yearly (TF-WA-05). Maintenance package = one inspection of all machines per year, price by gym size and machine count, no range (0.6.2 MQ-03).
- Exclusions: normal wear after the term, misuse, assembly by third parties, missing maintenance, modifications (TF-WA-06). Telju assembles everything (TF-DI-02).
- No guaranteed parts delivery time (0.6.2 MQ-02).
- Certificates: CE, ISO 9001, ISO 14001 as "Herstellerangabe Telju Fitness" (0.6.8 round 5, TR-08). No ISO 20957 / EN 957 / Klasse S.
- Since 1985; two factories in Spain, Alcabón and Torrijos (data file founded, production_locations).
- Oldest install unknown: not mentioned (0.6.3 MQ-05). No durability data: no claim that Telju machines last longer.

## Not used

- Forum/complaint quotes on replacement cycles (master OP-05, HOLE-10): not maker figures, not published.
- Matrix Fitness US 10-year frame term: not on the German site (data file note), not used.
- Technogym home-use 2-year shop warranty: home use, not used.
