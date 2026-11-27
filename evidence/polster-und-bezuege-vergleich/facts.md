# Facts: /polster-und-bezuege-vergleich

Every upholstery fact the post may use. Sources: data/manufacturers/*.json (checked 2026-11-25/26) and the maker pages those files cite, re-read 2026-11-27. Telju facts: data file + TELJU-MASTER-CONTEXT-2026-11-11.md §0.6 (overrides) and §5.1.

## Telju Fitness
- Data file `customisation`: 40 RAL-Farben für den Rahmen, Polsterfarbe frei, Kontrastnähte, Logo als Stickerei auf dem Polster oder als Prägung oder Lasergravur auf dem Rahmen; ohne Aufpreis, ab einem Gerät (telju.de/individualisierung, /referenzen).
- §0.6.5 MQ-15: leather colour and leather type, frame colour, stitching colour, logo embroidered into the leather; all free. (publish: yes)
- §0.6.4 MQ-09: custom colour and logo do not add time. (publish: yes)
- §0.6.8 warranty table: upholstery 6 months; warranty covers parts, technician travel and labour. (publish: yes)
- §5.1 TF-CU-02: free Wunschfarben (Stahl, Polster, Naht, Logo) for SHOCK, Heavy Lifters, PEAK and racks.
- §5.1 TF-CU-04: custom upholstery samples sent for bigger projects.
- §5.1 TF-CU-05: later reorders in the same steel and upholstery colours guaranteed.
- §5.1 TF-PR-15: high-quality leather and threads; Telju's experience: 10+ years under heavy club use, average refresh after 10 years. Published only as "Erfahrungswert von Telju Fitness".
- Lead time 90 Arbeitstage (data `lead_time`), no DACH office (data `dach_office`), price on request (data `price_publication`).
- SPEC Pillars case: custom colours dark grey / brown leather / white stitching at no surcharge.

## Competitors (data file field -> value; source)
- Atlantis `customisation`: 12 Standard-Polsterfarben, 44 weitere auf Anfrage; Logos auf dem Polster; Aufpreis nicht angegeben. `frame_warranty`: 180 Tage auf Polster. `production_locations` note: upholstery in-house in Laval (atlantisstrength.com/manufacturing). Re-read FAQ 2026-11-27: confirms 12 + 44 and logos; no material stated.
- DHZ Fitness `customisation`: Polsterfarben je Serie, z. B. S FORCE 5 Polsterfarben; Logo-Branding. `frame_warranty`: Polster 6 Monate. Re-read /service/ 2026-11-27: "Polster: 6 Monate".
- gym80 `customisation`: 18 Standard-Polsterfarben mit Wunsch-Nahtfarbe; Logos gestickt oder gelasert. Re-read /customizing/ 2026-11-27: "Logos und Grafiken auf dem Polster? Gestickt oder gelasert", further options on request. Garantiebestimmung SYGNUM PDF (cited in `frame_warranty`), re-read 2026-11-27 with pdftotext: "Polster-Verfärbung" and "Polster-Schaumstoff/-Dämmung" both in the 1-Jahr column (see source-gym80-garantie-sygnum.txt). Only maker that names foam.
- Gymleco `customisation`: Standard-Polster Schwarz, Rot oder Braun. `frame_warranty`: 1 Jahr auf Polster.
- Life Fitness `customisation`: Farbe, Materialauswahl auf Anfrage über Vertrieb. Strength warranty page (cited in `frame_warranty`), re-read 2026-11-27: "Polster / Kosmetik: 3 Monate" for all Life Fitness and Hammer Strength strength machines.
- Matrix `customisation`: Polsterfarben nicht angegeben. `frame_warranty` note: Garantie inkl. Verschleißteilen, no duration.
- Panatta `customisation`: über 2.000 Farbkombinationen für Rahmen und Polster, Logo-Stickerei vorne bis 14 × 14 cm, seitlich bis 20 × 4 cm; Sonder-Texturen optional. Polster warranty not published (no standard warranty). /atelier/ returned 403 on 2026-11-27; data file value used.
- Precor `customisation`: Polster in Schwarz, weitere Polsterfarben mit längerer Lieferzeit. RSL0602 sell sheet re-read: 12 additional upholstery options listed; "Bei zusätzlichen Polsterungsoptionen kann es zu längeren Lieferzeiten kommen." Warranty PDF does not name Polster ("Oberflächenmaterial" not used: unclear).
- Prime Fitness `customisation`: nicht angegeben.
- Technogym `customisation`: Technogym Atelier, individuelle Geräteausführungen passend zur Markenidentität. Polster details not stated.

## Not available from any maker in the data set
- Foam density, foam thickness, cover material (leather vs. synthetic) except Telju (leather) and Life Fitness ("Materialauswahl").
- Prices for re-upholstering or spare upholstery.
