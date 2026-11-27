# Facts allowed in /ce-und-iso-zertifikate-fitnessgeraete (checked 26.–27.11.2026)

Every number and claim in the post comes from this list. Nothing else.

## Law and standards (authoritative outbound sources)

| # | Fact | Source |
|---|---|---|
| L1 | With the CE marking the manufacturer declares that the product meets the EU product rules; the product can then move and be sold freely in the EU. | Your Europe, "CE-Kennzeichnung" (EU), https://europa.eu/youreurope/business/product-requirements/labels-markings/ce-marking/index_de.htm |
| L2 | The manufacturer is responsible; CE marking is mandatory only for products covered by harmonised EU rules that require it (examples: toys, electrical products, medical devices, PPE). Other products fall under general product safety. | Your Europe (L1) |
| L3 | Manufacturer compiles technical documentation, writes and signs an EU declaration of conformity (EU-Konformitätserklärung). | Your Europe (L1) |
| L4 | Self-assessment where allowed; where third-party testing is required, a notified body (notifizierte Stelle) is involved and its four-digit number stands next to the CE mark. | Your Europe (L1) |
| L5 | Declaration and technical documentation are kept for at least 10 years after placing on the market. | Your Europe (L1) |
| L6 | Machinery Directive 2006/42/EG covers machines with a drive system other than directly applied human force (Art. 2a); it is replaced by Machinery Regulation (EU) 2023/1230, repeal with effect from 20.01.2027. | Wikipedia "Maschinenrichtlinie" (date); Directive text Art. 2(a) (definition). Not linked (outbound cap 3). |
| L7 | ISO 20957-1:2024, 3rd edition (November 2024): stationary training equipment, part 1, general safety requirements and test methods, includes a classification system; indoor use; replaces ISO 20957-1:2013. The series succeeded the older EN 957 series. Other parts cover specific device types (e.g. part 2 strength equipment, part 6 treadmills). | ISO, https://www.iso.org/standard/81908.html (via search snippet and AFNOR listing; iso.org blocks automated fetch) |
| L8 | ISO 9001 sets requirements for quality management systems (Qualitätsmanagementsysteme) and applies to organisations regardless of type, size and product; certification is done by certification bodies (Zertifizierungsstellen). ISO 14001 is the parallel standard for environmental management systems. A management-system certificate covers the organisation and its processes, not a product test. Validity period NOT stated (Wikipedia does not confirm), so the post only tells readers to check the date on the certificate. | Wikipedia "ISO 9001", https://de.wikipedia.org/wiki/ISO_9001 |

Hard rule from the orchestrator and SPEC: no claim that Telju or any other maker meets ISO 20957 / EN 957 / "Klasse S". Class letters are not explained (could not be verified against the standard text).

## Makers (data files in ~/profi-fitnessgeraete/data/manufacturers)

| # | Fact | Source |
|---|---|---|
| M1 | Panatta: Fertigung in Italien nach EN ISO 9001 und EN ISO 14001 | panatta.json stark_bei (checked 2026-11-26), Refs component |
| M2 | No other data file states ISO 9001/14001, CE or a norm. The post makes no statement about other makers' certificates. | grep of all data files |

## Telju Fitness

| # | Fact | Source |
|---|---|---|
| T1 | Both Telju plants (Alcabón and Torrijos, Spain) are certified to ISO 9001:2015 and ISO 14001:2015 (UNE-EN ISO). | telju.de/ueber-uns (followed link); master file §0.6 round 5 |
| T2 | Telju machines carry the CE marking. Cite as "Herstellerangabe Telju Fitness". | master file §0.6 round 5 ("CE marking stays"), TF-CE-01 |
| T3 | No certificate documents are shown on telju.de (Ben's choice). | master file TF-9 / TF-CE-01 |
| T4 | Telju machines are not medical devices. | master file TF-CE-05 |
| T5 | Two own plants, Direktvertrieb ohne Händler, founded 1985, seat Moerdijk (NL). | telju-fitness.json |
| T6 | Answer within 24 hours. | master file §0.6 round 4 |
| T7 | Not allowed: ISO 20957, EN 957, Klasse S, any class. | master file §0.6 round 5, MQ-06 |
