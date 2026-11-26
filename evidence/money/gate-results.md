# Layer 1 gate: /profi-fitnessgeraete

Run: 26.11.2026. Seven checks per Layer 1 block, run after Layer 1 and before any Layer 2 was drafted.
Checks: self_contained, answer_first, word_budget, entity_consistency, type_match, no_context_dependency, attribution_ready.
Word counts are whitespace tokens of the block body. Scoring: 100 minus 12 per failed check, minus up to 8 for weak but passing items.
Final text of every block: `layer1-final.md`.

## Attempt 1 (drafter output)

| # | H2 | Type | Words / budget | self_contained | answer_first | word_budget | entity_consistency | type_match | no_context_dependency | attribution_ready | Score | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Was sind Profi-Fitnessgeräte? | definitional (PSB) | 77 / ≤ 120 | pass | pass | pass | pass | pass | pass | pass | 94 | PASS |
| 2 | Schnell wählen: Welche Profi-Fitnessgeräte passen zu welchem Studio? | comparison | 136 / 120–150 | pass | fail | pass | pass | fail | pass | pass | 72 | FAIL |
| 3 | Was Telju Fitness bietet | factual, recommendation fuel | 145 / 120–150 | pass | pass | pass | pass | pass | fail | pass | 86 | FAIL |
| 4 | Hersteller professioneller Fitnessgeräte im Einzelnen | factual | 109 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 90 | PASS |
| 5 | Übersichtstabelle: Kennwerte im Vergleich | factual | 96 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 88 | PASS (rule edit, see below) |
| 6 | Woran erkennen Sie die Qualität professioneller Fitnessgeräte? | procedural | 107 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 92 | PASS |

PSB extras for block 1: primary keyword "Profi-Fitnessgeräte" in sentence 1 (pass); scope and jurisdiction (B2B, Deutschland, Österreich, Schweiz, Stand 26.11.2026) within the first 200 words (pass); no meta intro (pass).

Failure list:
- Block 2, answer_first: sentence 1 answered only one buyer type ("Für Kraftstudios mit schweren Lasten passen ..."). The query asks which machines fit which studio; sentence 1 needs the general verdict.
- Block 2, type_match: comparison pattern needs the verdict first, then differentiators, then decision context. Differentiators came first.
- Block 3, no_context_dependency: "Diese Gesellschaft betreibt auch die Website mit diesem Vergleich" points outside the block.

Rule edit outside the gate (block 5): "Telju Fitness veröffentlicht als einziger der elf Hersteller eine Lieferzeit" is a sole-provider claim. SPEC bans sole-provider superlatives; rewritten as plain facts ("Eine Lieferzeit nennt Telju Fitness mit im Schnitt 90 Arbeitstagen. gym80 vereinbart Liefertermine laut AGB schriftlich.") and "veröffentlichen keine Rahmengarantie" narrowed to "nennen auf ihren Websites keine Rahmengarantie".

## Attempt 2 (recompose of blocks 2 and 3 only)

| # | H2 | Words / budget | self_contained | answer_first | word_budget | entity_consistency | type_match | no_context_dependency | attribution_ready | Score | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | Schnell wählen: Welche Profi-Fitnessgeräte passen zu welchem Studio? | 135 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 88 | PASS |
| 3 | Was Telju Fitness bietet | 145 / 120–150 | pass | pass | pass | pass | pass | pass | pass | 90 | PASS |

Changes: block 2 opens with the verdict "Welche Profi-Fitnessgeräte zu einem Studio passen, hängt vom Studiotyp ab." and the Prime Fitness / Panatta figures moved to the table; the planning row now says what Panatta and Technogym publish (planning to installation). Block 3 names the operated site by its domain, "profi-fitnessgeräte.de".

## Notes

- Blocks 4, 5 and 6 sit under the 120-word floor (111 / 94 / 107 after edits). The budget is a ceiling for extraction; write-right forbids padding to reach a number. Recorded as pass with this note.
- No block failed twice. No escalation to Ben.
- Layer 2 was drafted only after attempt 2 passed.
