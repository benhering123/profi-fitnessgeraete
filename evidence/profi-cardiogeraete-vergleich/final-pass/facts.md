# Fact recheck, final pass 2026-11-30

Sources: data/manufacturers/*.json (checked 2026-11-25/26), TELJU-MASTER-CONTEXT-2026-11-11.md §0.6.

| Claim | Source | Action |
|---|---|---|
| Telju cardio range (Laufband, Ergometer, Crosstrainer, Rudergerät, Treppensteiger) | telju-fitness.json product_lines_cardio | kept |
| Telju warranty: structure unlimited, motor 2 J., mechanics 2 J., screens/electronics 1 J.; covers parts, travel, labour | §0.6.8 warranty table; §0.6.2 MQ-04 | kept |
| Ø 90 Arbeitstage to handover incl. customisation and installation | telju-fitness.json lead_time; §0.6.4 MQ-08 | kept |
| Quote binding one month | §0.6.5 MQ-17 | kept |
| Showrooms Veenendaal and Dordrecht; seat Moerdijk | §0.6.8 showrooms (round 4); telju-fitness.json legal_entity | kept |
| Own repairs in NL/BE/German regions bordering NL; one partner per region elsewhere; no fixed parts time | §0.6.2 MQ-01, MQ-02 | kept |
| Maintenance package: one inspection/year, price by size/number | §0.6.2 MQ-03 | kept |
| Phone 08:00–19:00 except Sunday | §0.6.2 contact | kept |
| Freight risk until handover; permit before ordering recommended | §0.6.8 MQ-24, AEO 47 | kept |
| 3D planning 1.500 €, full credit > 50.000 €, 1.000 € below; configurator free | telju-fitness.json planning_turnkey; §0.6.1 TC-10 | kept |
| Leasing from 10.000 €, companies only, 50/50 without Bonitätsprüfung, partner leasing | telju-fitness.json financing_leasing | kept |
| "Die Angaben stammen von Telju Fitness, Stand 26.11.2026" | telju-fitness.json checked = 2026-11-25 | fixed to 25.11.2026 |
| Other makers (DHZ, Gymleco, Life Fitness, Matrix, Panatta, Precor, Technogym): origin, cardio lines, frame warranty, service, planning, prices | respective JSON fields | all matched, kept |
| Matrix warranty incl. Verschleißteile, Ersatzteile, Anfahrt, Arbeitszeit; 48 h window | matrix-fitness.json | kept |
| 8 of 11 makers build cardio (Atlantis, gym80, Prime Fitness: Nein) | product_lines_cardio in all 11 files | kept |
| QuickPick row "Studio, das Cardiogeräte lange nutzen will" | durability framing, not a sourced claim | relabelled "Studio, das auf eine lange Rahmengarantie achtet" |

No unsourced claim deleted. No lifespan years, no ISO 20957/EN 957/Klasse S, no Schaum.
