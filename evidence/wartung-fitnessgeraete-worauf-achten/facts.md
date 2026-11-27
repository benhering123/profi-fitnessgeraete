# Facts used: /wartung-fitnessgeraete-worauf-achten

Every figure in the post traces to a line here. Collected 26.11.2026.

## Telju Fitness (operator)

Source: ~/telju-website/research/TELJU-MASTER-CONTEXT-2026-11-11.md §0.6 (overrides older values), data/manufacturers/telju-fitness.json.

| Fact | Source |
|---|---|
| Wartungspaket = eine Inspektion aller Geräte pro Jahr; Preis nach Studiogröße und Geräteanzahl; keine Preisspanne | §0.6.2 MQ-03 (publish: yes, no price) |
| Garantie deckt Teile, Anfahrt des Technikers und Arbeitszeit | §0.6.2 MQ-04; §0.6.8 warranty table |
| Kraft: Rahmen/Metallstruktur 6 Jahre; Polster 6 Monate; bewegliche Teile (Gelenke, Buchsen, Schrauben, Lager) 1 Jahr; Gewichtsblöcke 2 Jahre; Gewichte/Scheiben 2 Jahre; Führungsstangen 2 Jahre; Griffe 1 Jahr; Federn 1 Jahr; Seile 6 Monate; Rollen 2 Jahre | §0.6.8 warranty table 2026-11-12; telju-fitness.json frame_warranty (telju.de/agb) |
| Cardio: Struktur unbegrenzt; Laufbandmotor 2 Jahre; Mechanik 2 Jahre; Bildschirme und Elektronik 1 Jahr | §0.6.8 warranty table |
| Reparatur selbst in NL, BE und deutschen Grenzregionen zu NL; anderswo ein Servicepartner pro Region | §0.6.2 MQ-01 |
| Keine garantierte Lieferzeit für Ersatzteile; Teile werden immer geliefert, wenn nötig | §0.6.2 MQ-02 |
| Deutschsprachiges Team; Telefon 08:00–19:00 täglich außer Sonntag; E-Mail am selben oder nächsten Tag | §0.6.2 contact |
| Sitz Moerdijk (NL) | telju-fitness.json legal_entity |
| Antwort innerhalb von 24 Stunden (CTA) | §0.6.8 round 4 |
| Lieferung, Montage und Einweisung vor Ort in DE/AT/CH | telju-fitness.json dach_service |

## Other makers (data/manufacturers/*.json, checked 26.11.2026)

| Maker | Fact | Source URL (nofollow) |
|---|---|---|
| Precor | Eigener Kundendienst in Deutschland; vorbeugende Wartung und Serviceverträge nach Ablauf der Garantie | precor.json dach_service |
| Technogym | Über 1.500 zertifizierte Servicetechniker; Serviceverträge von präventiver Wartung bis zu individuellen Vereinbarungen; Support rund um die Uhr | technogym.json dach_service |
| Panatta | Kundendienst aus Italien mit deutscher Service-Adresse; Wartungsverträge Standard, Garantieverlängerung, Full Service (Komplettgarantie 5 Jahre) | panatta.json dach_service, frame_warranty |
| Matrix Fitness | MATRIX SERVICE DIRECT, Reaktionszeitfenster 48 Stunden mit Ferndiagnose oder Diagnose vor Ort; Schulungen für das Personal | matrix-fitness.json dach_service |
| DHZ Fitness | Eigenes Serviceteam; Ersatzteile im deutschen Zentrallager | dhz-fitness.json dach_service |
| Life Fitness | Reparaturen durch werkseitig zertifizierte Techniker | life-fitness.json dach_service |

No maker publishes prices for maintenance contracts (none in the data files).
gym80 not used in this post (rule: nothing that could read as negative about gym80 service/warranty; neutral facts not needed).

## General (outbound)

- DIN 31051 divides Instandhaltung into Wartung, Inspektion, Instandsetzung and Verbesserung: https://de.wikipedia.org/wiki/Instandhaltung
- Verkehrssicherungspflicht: https://de.wikipedia.org/wiki/Verkehrssicherungspflicht
