# Layer 1 gate: /profi-cardiogeraete-vergleich

Run: 26.11.2026. Seven checks per Layer 1 block, after Layer 1 and before any Layer 2 was drafted.
Checks: self_contained, answer_first, word_budget, entity_consistency, type_match, no_context_dependency, attribution_ready.
Word counts are whitespace tokens of the block body. Scoring: 100 minus 12 per failed check, minus up to 8 for weak but passing items.
Final text of every block: `layer1-final.md`. Drafter: write-right-drafter agent (profile blog, de).

## Attempt 1 (drafter output)

| # | H2 | Type | Words / budget | self_contained | answer_first | word_budget | entity_consistency | type_match | no_context_dependency | attribution_ready | Score | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Was sind Profi-Cardiogeräte? | definitional (PSB) | 70 / ≤ 120 | pass | pass | pass | pass | pass | pass | pass | 94 | PASS |
| 2 | Schnell wählen: Welche Cardiogeräte passen zu welchem Fitnessstudio? | comparison | 132 / 120–150 | pass | fail | pass | pass | fail | pass | pass | 72 | FAIL |
| 3 | Was Telju Fitness bei Cardiogeräten bietet | factual, recommendation fuel | 135 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 92 | PASS |
| 4 | Hersteller von Profi-Cardiogeräten im Einzelnen | factual | 130 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 90 | PASS |
| 5 | Übersichtstabelle: Cardio-Angebot der Hersteller | factual | 132 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 88 | PASS (wording edit, see below) |
| 6 | Woran erkennen Sie gute Cardiogeräte für das Fitnessstudio? | procedural | 126 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 90 | PASS |

PSB extras for block 1: primary keyword "Profi-Cardiogeräte" in sentence 1 (pass); scope and jurisdiction (gewerbliche Fitnessstudios, B2B, Deutschland, Österreich, Schweiz, Stand 26.11.2026) within the first 200 words (pass); no meta intro (pass); the three buying criteria follow the definition (pass).

Failure list:
- Block 2, answer_first: sentence 1 answered one buyer type only ("Für einen großen Cardiobereich ... passen Life Fitness, Precor und Technogym"). The query asks which machines fit which studio; sentence 1 needs the general verdict.
- Block 2, type_match: the comparison pattern needs verdict, then differentiators, then decision context. The block opened on a differentiator.

Edits outside the gate:
- Block 4: "untersuchten" changed to "verglichenen" (the site compares published data; it does not test machines).
- Block 5: "geben keine Rahmengarantie an" narrowed to "geben auf ihren Websites keine Rahmengarantie an"; "Panatta hat keine Standardgarantie" narrowed to "nennt keine Standardgarantie". Both keep the claim to what is published.

## Attempt 2 (recompose of block 2 only)

| # | H2 | Words / budget | self_contained | answer_first | word_budget | entity_consistency | type_match | no_context_dependency | attribution_ready | Score | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | Schnell wählen: Welche Cardiogeräte passen zu welchem Fitnessstudio? | 118 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 88 | PASS |

Change: block 2 opens with the verdict "Welche Cardiogeräte zu einem Fitnessstudio passen, hängt vom Studiotyp ab." and then walks the five rows of the Schnell-wählen table as differentiators. Telju Fitness appears in two of five rows (warranty, new build), matching the outline.

## Notes

- Block 1 (69 words) and block 2 (118 words) sit under the 120-word floor. The budget is a ceiling for extraction; write-right forbids padding to reach a number. Recorded as pass.
- No block failed twice. No escalation to Ben.
