# Final pass facts: /wartung-fitnessgeraete-worauf-achten (2026-11-30)

| Claim | Source | Action |
|---|---|---|
| DIN 31051: vier Teile der Instandhaltung | outbound link de.wikipedia.org/wiki/Instandhaltung (in post) | kept |
| Telju Garantietabelle Kraft (Rahmen 6 J., Polster/Seile 6 Mon., bewegliche Teile/Griffe/Federn 1 J., Blöcke/Gewichte/Führungsstangen/Rollen 2 J.) | MC 0.6.8 warranty table | kept |
| Telju Cardio: Struktur unbegrenzt, Motor/Mechanik 2 J., Elektronik 1 J. | MC 0.6.8 warranty table | kept |
| "Geht ein Bildschirm nach dem ersten Jahr kaputt, zahlen Sie die Reparatur selbst" | inference; warranty can be extended via maintenance package (MC TF-WA-05) | rephrased: "fällt die Reparatur nicht mehr unter die Garantie" |
| Wartungspaket 1 Inspektion/Jahr, Preis nach Größe/Geräten, keine Preisspanne | MC 0.6.2 MQ-03 | kept |
| Garantie deckt Teile, Anfahrt, Arbeitszeit; ab Übergabe; an Wartung gebunden; Verlängerung; 24/7 und Leasing; Ausschlüsse; Meldung info@telju.de mit Fotos | MC 0.6.2 MQ-04; TF-WA-04..07 | kept |
| Service NL/BE/Grenzregion selbst, sonst Partner pro Region; keine garantierte Teile-Lieferzeit | MC 0.6.2 MQ-01/02; json dach_service note | kept |
| Telefon 08:00–19:00 außer sonntags; E-Mail selber/nächster Tag; Antwort 24 h | MC 0.6.2 contact; 0.6.8 | kept |
| "Telju Fitness BeNeLux B.V. ... stellt die Geräte her" | wrong: the B.V. is the seller/site operator (json legal_entity note); production is in Spain (json production_locations) | fixed |
| "Sitz in Moerdijk (NL)" / H3 "Was Telju Fitness nicht hat" | json dach_office ("Kein Standort in DACH angegeben"), legal_entity; MC 0.6.8 Showrooms | rewritten to state the missing DACH location; "(NL)" code dropped |
| Lieferung, Montage, Einweisung in DE/AT/CH | json dach_service | kept |
| DHZ, Life Fitness, Matrix (48 h, Schulungen), Panatta (Standard/Garantieverlängerung/Full Service 5 J.), Precor, Technogym (1.500 Techniker, 24/7-Support, Serviceverträge) | respective json dach_service / frame_warranty | verified, kept |
| Kein Hersteller nennt Preis für Wartungsvertrag | no maker json has a maintenance price | kept |
| Verkehrssicherungspflicht definition | outbound link de.wikipedia.org (in post) | kept |

Grep: no banned terms.
