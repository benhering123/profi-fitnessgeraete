# Final pass: facts, /rahmen-und-stahl-vergleich (2026-11-30)

Sources: data/manufacturers/*.json (frame_warranty, customisation, production_locations, price_publication, product_lines_cardio),
TELJU-MASTER-CONTEXT-2026-11-11.md §0.6 (warranty table 2026-11-12) and §5 rows TF-CO-01/02 (L2397-2398), TF-FA-03/04/06 (L2437-2440), TF-CU-01/02/05 (L2482-2486), TF-PR-13 (L2468).

| Claim | Source line | Action |
|---|---|---|
| Frame warranties: Gymleco lifetime, gym80 25 J (SYGNUM, PURE KRAFT, from July 2021, bent frame/fatigue), Atlantis/Life Fitness/Precor 10 J, DHZ 5 J, Panatta only by service contract up to 5 J, Matrix/PRIME/Technogym none; cardio LF/Precor 7 J | each frame_warranty | verified, kept |
| Welds named: Atlantis, DHZ, gym80, Gymleco | frame_warranty values | verified, kept |
| Factories: Laval, Gelsenkirchen, Eskilstuna, Apiro (20.000 m²), Taichung + 2,5 Mio. m² in 4 countries, Cesena + Malý Krtíš, NW Pennsylvania, DHZ >95 % own parts; LF/Precor none | production_locations | verified, kept |
| Frame colours per maker (Atlantis 13, Panatta >2.000, gym80 5 + special, Gymleco black/white + 10 %, Precor custom with longer lead time, Matrix 5, Technogym Artis 3) | customisation | verified, kept |
| Telju 6 J strength frame, unlimited cardio frame; covers parts, travel, labour | telju-fitness.json frame_warranty; §0.6 warranty table | verified, kept |
| Telju 40 RAL colours free from one machine; logo embossed/laser on frame, embroidered on upholstery | telju-fitness.json customisation; §0.6.8 logo methods | verified, kept |
| Colours apply to SHOCK, Heavy Lifters, PEAK, racks; reorders in same colours guaranteed | TF-CU-02, TF-CU-05 | verified, kept |
| Founded 1985 in Alcabón from a metal firm casting weight plates | TF-CO-01/02; Ben decision 1985 | verified, kept |
| Racks/benches own factories; cardio bought in to Telju designs; ships mostly disassembled; no anchoring | TF-FA-03/04/06, TF-PR-13 | verified, kept |
| No steel figures (wall thickness, profile, grade) for any maker | absent in all data files | verified, all "Nicht angegeben" |
| "nennen gym80 und Gymleco über 10 Jahre Rahmengarantie" (prose) and QuickPick need "Rahmengarantie über 10 Jahre" | gym80 25 J, Gymleco lebenslang | rephrased to the exact sourced figures (banned phrase "über 10 Jahre" removed) |
| Haltbarkeit link sentence "zeigt, wie lange Kraftgeräte im Studiobetrieb halten" | implied lifespan figures; no source | rephrased to "woran Sie erkennen, ob ein Gerät den Studiobetrieb lange mitmacht" (no duration) |

Banned-term check: no Schaum, 20957, EN 957, Klasse S, "über 10 Jahre", "10–20"; no Telju lifespan claim; nothing negative on gym80; no sister-site names.
