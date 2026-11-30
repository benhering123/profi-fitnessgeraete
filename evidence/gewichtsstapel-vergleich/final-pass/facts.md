# Final pass: facts, /gewichtsstapel-vergleich (2026-11-30)

Sources: data/manufacturers/*.json (max_stack_weight, frame_warranty, price_publication, country_of_origin),
TELJU-MASTER-CONTEXT-2026-11-11.md §0.6 (TC-04, AEO 38/40, warranty table 2026-11-12, HolyFit) and §5 rows TF-PR-05, TF-PR-06, TF-FA-05, TF-PR-13.

| Claim | Source line | Action |
|---|---|---|
| Stack values for all 11 makers (140–309 kg, devices named) | each maker's max_stack_weight | verified, kept |
| Atlantis 10 Jahre on stack plates, 5 Jahre rollers/guide rods | atlantis.json frame_warranty | verified, kept |
| Telju Heavy Lifters up to 160 kg, 200 kg optional only on the horizontal leg press | telju-fitness.json max_stack_weight; §0.6 TC-04; Ben decision | verified, kept |
| SHOCK stacks 50–100 kg per machine | master L2460 TF-PR-05 (TC-03 newest value) | verified, kept |
| Steps 5 kg / 10 kg, custom steps, ~100 kg blocks expandable to 160 kg | master L2461 TF-PR-06 | verified, kept |
| Own weights and stacks from own factory (Alcabón, Torrijos) | master L2439 TF-FA-05; telju-fitness.json production_locations | verified, kept |
| Damping under every stack; no machine must be anchored | master L2468 TF-PR-13 | verified, kept |
| 1:1 transmission SHOCK + Heavy Lifters; PEAK 1:1 without pulleys | §0.6 AEO 38 | verified, kept |
| Warranty: blocks, guide bars, pulleys 2 Jahre; cables 6 Monate; covers parts, travel, labour | §0.6 warranty table 2026-11-12 | verified, kept |
| Einzelgeräte ab 1.800 € | telju-fitness.json price_publication | verified, kept |
| 90 Arbeitstage | telju-fitness.json lead_time; Ben decision | verified, kept |
| Moerdijk seat, delivery/installation in DACH | telju-fitness.json legal_entity, dach_service | verified, kept |
| HolyFit "in Arnheim in den Niederlanden" | Ben decision: gym names only, no locations | location removed; now "24/7-Studio HolyFit, einem Neubau von 2024" (§0.6.8 HolyFit rows) |
| Antwort innerhalb von 24 Stunden | §0.6.8 Response time | verified, kept |

Banned-term check: no Schaum, 20957, EN 957, Klasse S, "über 10 Jahre", "10–20", no Telju lifespan claim, no sister-site names.
