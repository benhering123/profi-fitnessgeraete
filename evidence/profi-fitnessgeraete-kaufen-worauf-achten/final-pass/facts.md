# Final pass: facts, /profi-fitnessgeraete-kaufen-worauf-achten (2026-11-30)

Sources: data/manufacturers/*.json; TELJU-MASTER-CONTEXT-2026-11-11.md §0.6 (MQ-01/02/03/08/09/13/17/24, AEO 38/40/47, warranty table 2026-11-12, contact hours, showrooms, certificates round 5).

| Claim | Source line | Action |
|---|---|---|
| Frame warranties per maker (5 J to lifetime; LF 10 J from 1 April 2026; Panatta via service contract; Matrix/PRIME/Technogym none) | frame_warranty per file | verified, kept |
| Polster: DHZ 6 Monate, Telju 6 Monate, Gymleco 1 Jahr | dhz/telju/gymleco frame_warranty; §0.6 warranty table | verified, kept |
| Telju parts table (frame 6 J; blocks, plates, guide bars, pulleys 2 J; moving parts, handles, springs 1 J; upholstery, cables 6 M); covers parts, travel, labour | §0.6 warranty table 2026-11-12 | verified, kept |
| "Polster und Seile ... bei vielen Herstellern Monate statt Jahre" | only DHZ (6 M), Atlantis (180 Tage), Telju (6 M) support it | changed to "bei mehreren Herstellern" + named DHZ 6 Monate, Atlantis 180 Tage |
| "Atlantis verkauft über autorisierte Händler" | atlantis sales_model: "überwiegend ... Direktkauf möglich" | corrected to "überwiegend über autorisierte Händler" |
| FAQ "die meisten Hersteller zeigen ihre Geräte in Showrooms oder bei Händlern" | no source for "die meisten" | replaced by "mehrere Hersteller" + DHZ showroom Berlin (dhz-fitness dach_office) and Telju showrooms Veenendaal, Dordrecht (§0.6.8) |
| Telju sells direct without dealers; Gymleco via local partners; Technogym leasing for companies | sales_model / financing_leasing | verified, kept |
| Heavy Lifters 160 kg, 200 kg optional horizontal leg press; SHOCK/HL 1:1; PEAK plate-loaded 1:1 | telju max_stack_weight; §0.6 AEO 38/40 | verified, kept |
| 90 Arbeitstage incl. production, delivery, installation; colour/logo add no time; interior built in parallel; Telju carries freight risk | telju lead_time; MQ-08, MQ-09, MQ-24 | verified, kept |
| gym80 lead times only approximate, binding dates in writing; 50 % on order, 50 % before delivery (AGB) | gym80 lead_time, financing_leasing | verified, kept (neutral wording, not service/warranty) |
| Prices: entry 1.800 €; full build 300/450/600 m² ranges; quote binding 1 month; 3D planning 1.500 € with credit rule; leasing from 10.000 €, companies only, 50/50 without credit check | telju price_publication, planning_turnkey, financing_leasing; MQ-13, MQ-17, TC-10 | verified, kept (no interest rate, no installation %) |
| Service: own repairs NL, BE, German border regions; one partner per region elsewhere; no fixed parts time; maintenance = 1 inspection/year | MQ-01, MQ-02, MQ-03 | verified, kept |
| gym80 technician reply within 24 h on workdays; Matrix 48 h window; DHZ central warehouse DE; Precor own service DE | dach_service per file | verified, kept |
| German-speaking phone 08:00-19:00 except Sunday; reply within 24 h | §0.6.2 contact; §0.6.8 response time | verified, kept |
| CE + ISO 9001/14001 for Telju | §0.6.8 certificates | verified, kept |
| Permit / change of use before ordering | §0.6.8 AEO 47 (recommendation) | verified, kept as recommendation |
| Entity spelling "Prime Fitness" | data name "PRIME Fitness" | corrected (2x) |

No unsourced claim was deleted outright; the three corrected claims were narrowed to their sources. No Telju lifespan claim (FAQ says no maker states a lifespan). Banned-term check clean.
