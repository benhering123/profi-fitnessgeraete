# Final-pass fact recheck: /polster-und-bezuege-vergleich (2026-11-30)

Sources: data/manufacturers/*.json, TELJU-MASTER-CONTEXT-2026-11-11.md (§0.6 first, then §5.1), outbound links already in the post.

| Claim | Source line | Action |
|---|---|---|
| gym80 SYGNUM: 1 Jahr auf Verfärbung und "Schaumstoff" (QuickPick note, card garantie, card stark, Schnell-wählen prose, footnote 2, explainer) | gym80.json frame_warranty source (Garantiebestimmung SYGNUM: "Polster-Verfärbung", "Polster-Schaumstoff/-Dämmung", 1 Jahr) | Kept the fact, reworded to "Dämmung der Polster" (word "Schaum" removed per Ben) |
| "Polster ... bestehen aus Schaumstoff unter einem Bezug" | none needed after rewording | Reworded: Bezug schützt die Polsterung; no foam word |
| "Alle Herstellerdaten gelten für Deutschland, Österreich und die Schweiz" | no maker states DACH-wide validity | Reworded to scope of the comparison (buyers in DACH) plus data date |
| Pillars of Strength: dunkelgrauer Rahmen, braunes Leder, weiße Nähte, ohne Aufpreis; Offenlegung Mitinhaber | only in SPEC.md (not an allowed source for this pass) | Deleted; replaced by "40 RAL-Farben für den Rahmen" (telju-fitness.json customisation) |
| "Sitz in Moerdijk (Niederlande)" | telju-fitness.json legal_entity | Kept Moerdijk, dropped country label per Ben's no-location rule |
| Wikipedia link "Schaumstoff" | outbound | Removed with the foam wording; Leder link stays |
| Angebotsfrage 2 "Welcher Schaumstoff ... Dichte" | n/a (question, not a claim) | Reworded to Polsterung, Dichte und Dicke |
| Telju: Leder, Lederart, Nähte, Logo-Stickerei, ohne Aufpreis, ab einem Gerät | telju-fitness.json customisation; §0.6.5 MQ-15 | Verified |
| Telju: Wunschfarben für SHOCK, Heavy Lifters, PEAK, Racks; Muster bei größeren Projekten; Nachbestellung garantiert | §5.1 TF-CU-02, TF-CU-04, TF-CU-05 | Verified |
| Telju: Polster 6 Monate, Rahmen 6 Jahre; Garantie deckt Teile, Anfahrt, Arbeitszeit | §0.6.8 warranty table; §0.6.2 MQ-04 | Verified |
| Telju: Wunschfarbe/Logo ohne längere Lieferzeit; 90 Arbeitstage | §0.6.4 MQ-09; telju-fitness.json lead_time | Verified |
| Telju: Showrooms Dordrecht und Veenendaal | §0.6.8 Showrooms (round 4) | Verified |
| Telju: Einzelgeräte ab 1.800 € | telju-fitness.json price_publication | Verified |
| Atlantis 12 + 44 Polsterfarben, Logos, 180 Tage, Polsterei in Laval | atlantis.json customisation, frame_warranty, production_locations note | Verified |
| DHZ S FORCE 5 Polsterfarben, Logo-Branding, Polster 6 Monate, Zentrallager | dhz-fitness.json customisation, frame_warranty, dach_service | Verified |
| gym80 18 Polsterfarben, Wunsch-Nahtfarbe, gestickt/gelasert | gym80.json customisation | Verified |
| Gymleco Schwarz/Rot/Braun, 1 Jahr Polster, 10 % Aufpreis Rahmen-Sonderfarbe, Ersatzteile auf Lager | gymleco.json customisation, frame_warranty, dach_service | Verified |
| Life Fitness Materialauswahl auf Anfrage, 3 Monate Polster/Kosmetik, zertifizierte Techniker | life-fitness.json customisation, dach_service; strength warranty page cited in frame_warranty | Verified |
| Panatta >2.000 Kombinationen, Stickerei 14 × 14 / 20 × 4 cm, Optional, keine Standardgarantie | panatta.json customisation, frame_warranty | Verified |
| Precor Schwarz + 12 weitere (RSL0602), längere Lieferzeit, Kundendienst DE, Polster nicht in Garantie | precor.json customisation (RSL0602 sell sheet), dach_service, warranty PDF | Verified |
| Matrix 5 Rahmenfarben, keine Polsterfarben; Technogym Atelier; Prime keine Farboptionen | matrix-fitness.json, technogym.json, prime-fitness.json customisation | Verified |

No Telju lifespan figure, no ISO 20957 / EN 957 / Klasse S, no ranking, nothing negative about gym80 service.

## Follow-up 2026-11-30 (coordinator decision)
- Restored: Pillars of Strength colour detail (dunkelgrauer Rahmen, braunes Leder, weiße Nähte, ohne Aufpreis) plus the co-owner disclosure. Source: SPEC.md line 94 (Ben's sheet; Ben confirmed Pillars numbers may be used on 2026-11-30). Town name "Dordrecht" left out. The 40-RAL sentence stays.
