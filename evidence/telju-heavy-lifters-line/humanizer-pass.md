# Humanizer pass: /telju-heavy-lifters-line (26.11.2026)

Run after write-right lint passed (rule-of-three fixes applied first). Rule: do not over-shorten; keep subjects.

Tells found:
- "Die Angaben stammen von Telju Fitness, Stand 26.11.2026." closed four blocks in the same words. Section 5 now attributes inline ("Laut Telju Fitness ..."). Sections 2 and 6 keep the closing source line, because Layer 1 blocks must carry their source when quoted alone.
- Clipped fragment after the rule-of-three fix: "Bewegliche Teile und Griffe haben 1 Jahr Garantie, Federn auch." Rewritten as a full clause with a subject ("für Federn gilt dieselbe Frist").
- "für Umlenkrollen ebenso" read as a list tail; now "für die Umlenkrollen ebenfalls".
- "Dort lohnt die Frage ..." lost its reference when read alone; now "An genau diesen Stationen lohnt sich die Frage ...".

Checked and left as is: no significance inflation, no promotional words, no -ing style padding, no negative parallelisms, no em dashes, no bold, no emoji, no chatbot artefacts, no generic conclusion. The repetition of "Jede SHOCK-Maschine gibt es auch als Heavy-Lifters-Version" across sections 1, 3 and 4 is deliberate (each Layer 1 block must be self-contained; locked entity).

Lint after this pass: see lint-final.txt (0 hard failures).
