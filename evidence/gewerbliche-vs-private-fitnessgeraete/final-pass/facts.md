# Final pass facts: /gewerbliche-vs-private-fitnessgeraete (2026-11-30)

Every maker value in picks, cards, rows and prose was checked against data/manufacturers/<slug>.json (values, stark_bei, weniger_geeignet_wenn, notes). Telju facts against json and MC §0.6.

| Claim | Source | Action |
|---|---|---|
| Rahmengarantien: Gymleco lebenslang, gym80 25 J., Atlantis/Life Fitness/Precor 10 J., Telju 6 J., DHZ 5 J.; Matrix/PRIME/Technogym nicht angegeben; Panatta per Servicevertrag bis 5 J. | each json frame_warranty | kept |
| Steckgewichte 309/245 (gym80), 300 (Panatta), 250 (Technogym), 229, 195, 188, 186, 182, 160 (+200 Beinpresse), 150, 140 | each json max_stack_weight; Ben (Telju) | kept |
| Picks note Technogym "über 1.500 Servicetechniker weltweit" | json says "über 1.500 zertifizierte Servicetechniker vor Ort", no "weltweit" | fixed to "über 1.500 zertifizierte Servicetechniker" |
| Leasing Ja/Teilweise/Nein/Nicht angegeben per maker | each json financing_leasing | kept |
| Heimgeräte: Life Fitness (Online-Shop Heimanwender), Technogym (Shop, 2 J. Garantie Heimgebrauch) | life-fitness sales_model; technogym frame_warranty note + linked shop page | kept |
| Life Fitness B2B tables, separate consumer table | life-fitness frame_warranty note | kept |
| Card lines (Atlantis Händler, DHZ Showroom 700 m² Berlin/Velten, gym80 seit 1980/30 Länder, Gymleco montiert/3D-Layout, Matrix Johnson Health Tech, Panatta 300 Maschinen/ISO 9001+14001, Precor Peloton, PRIME SmartStrength/Staffs UK, Technogym) | json fields and stark_bei/weniger_geeignet_wenn | verified, kept |
| gym80 weniger: no own financing offer | gym80 financing_leasing (neutral, not service/warranty) | kept |
| Telju: Spanien, 1985, Alcabón/Torrijos, B.V. Moerdijk, Linien SHOCK/Heavy Lifters/PEAK/Iron Captain, 6 J. Rahmen, Leasing ab 10.000 € nur Unternehmen, 50/50 ohne Bonitätsprüfung, 90 Arbeitstage, Showrooms Veenendaal/Dordrecht, 40 RAL, Logo-Varianten, ab 1.800 €, Angebot 1 Monat, Transportrisiko, Service-Regionen, Wartungspaket, Telefonzeiten | json; MC 0.6.1–0.6.8; Ben | kept |
| Verbrauchsgüterkauf | outbound link de.wikipedia.org (in post) | kept |

No unsourced claim found beyond the picks note. Grep: no banned terms.
