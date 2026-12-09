Status: resolved

# Goldfish Annotated Review Report

**Target:** `docs/machine-review-plan.md` (full file, lines 1-214) — round 2

## Reviewer Status

| Reviewer | Standard | Status |
| --- | --- | --- |
| `design_critic` | feature-spec-standard | completed (1 Blocker, 8 Major, 7 Nit) |
| `implementation_readiness` | implementation-readiness-standard | completed (3 Blocker, 9 Major, 8 Nit) |
| `codebase_details` | implementation-readiness-standard | completed (2 Blocker, 11 Major, 7 Nit) |
| `zoom_out` | zoom-out-standard | completed (0 Blocker, 6 Major, 5 Nit) |

Reviewers dispatched directly from the main context. Round verdict: **not clean**. Mode: auto accept.
No finding from round 1 was raised again at the same scope; round 1's fixes held.

## Prioritized Findings & AI Suggestions

### [Issue 1] [`all four`] - Severity: Blocker
*   **Affected Scope:** Line 143 (kafkalog row), 51-53, 161-163
*   **Discrepancy Description:** Lag boards are per track (inside `<g data-bookmark>`, moved by `live.ts:88`), not per consumer; "the consumer's x/marker" does not exist; moving `[data-lag]` out of the group breaks `live.ts:22`; the legend (`kafkalog/page.ts:134`) would become false; the acceptance cannot be measured because car numbers are in moved groups the tool skips.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Verified in `kafkalog/figure.ts:86-95` and `live.ts:22,88`.
*   ***Proposed Edit:*** Keep each lag board in its bookmark group and lay it flat on the gantry's top beam (`face: "top"`), so it no longer stands in front of the track behind; `live.ts` and the legend ("upper board = lag") stay valid; acceptance by eye on `shot.cjs` frames at three moments.

### [Issue 2] [`implementation_readiness`, `design_critic`, `codebase_details`] - Severity: Blocker
*   **Affected Scope:** Line 147 (stacks row)
*   **Discrepancy Description:** Raising the letters strands the caret hard-coded in `stacks/live.ts:116`, leaves tiles and frame at old z, the label overflows `DOC_H`, and `DOC_H` changes the `fitProjection` scale.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The cover is two thin posts crossing two letters that stay legible; the change touches five coupled values and the scale.
*   ***Proposed Edit:*** Drop stacks from §6 and record it as an accepted risk with the reason.

### [Issue 3] [`implementation_readiness`, `design_critic`, `codebase_details`] - Severity: Blocker / Major
*   **Affected Scope:** Lines 84-94, 114-137, 173-175
*   **Discrepancy Description:** The placement rule ignores parts the live code inserts or moves (pagination folders, rolling modules and flag), cannot be computed (no text-width helper), has no fit test for rule 2, no position for rule 3, assumes box parts (knobs, drum, coin tube are round), sizes top-face words with `face: "y"`, and leaves the English/Spanish disagreement open; the stop rule forbids the README's own fallbacks.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Replace with: words go on fixed parts (a moving part's fixed holder or rail instead); placement follows the README's "When words don't fit" order, judged on the longer of the two languages; `textSize` gets the face and `along` the word is on; acceptance is `check:words` plus a look at the screenshot; stop only for changes to plate, scale or live code.

### [Issue 4] [`all four`] - Severity: Major
*   **Affected Scope:** Lines 25-27, 96-134
*   **Discrepancy Description:** The main-part definition does not match the table (pubsub stations, ratelimit lanes, hashring bins, counter wheels and tracks, connpool roads; rolling "New version" is not a key; probes' word names the warehouse, not the pipes).
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Make §5 the authoritative list; state the exemptions (parts already lettered or numbered, moving tokens, ground features) and give each row its source key; fix rolling and probes.

### [Issue 5] [`zoom_out`, `design_critic`, `implementation_readiness`, `codebase_details`] - Severity: Major
*   **Affected Scope:** Lines 16-17, 158-167, 198-201
*   **Discrepancy Description:** The axe check is outside the goals (the figure is `role="img"`), under-specified, and has no baseline; the new `check:words` failure rule has no baseline, turns `main` red until Phase 2, and its fixed/moving test is a transform guess; `part-names.cjs` has no consumer and §2 was measured without it.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Drop axe and `part-names.cjs` from this plan; keep the failure rule of `check:words` unchanged; Phase 0 only adds a `TIMES` option and prints the cover's kind, both as reading aids; state how §2 was counted.

### [Issue 6] [`all four`] - Severity: Major
*   **Affected Scope:** Lines 144-146
*   **Discrepancy Description:** swr's plate grows 16, not 12, and the direction is missing; renderpath's plate must grow toward −y; decisions' `GATE_X` move shifts the slip's stop (`live.ts:238`) and may not clear PARSER, and `live.ts` does not animate the arm.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** swr: `COL_W` 44, plate +16 toward +x. renderpath: `RACK.y` −8, `PLATE.y` −8 and `PLATE.d` +8. decisions: drop from §6 as an accepted risk (the arm crosses the first letter only while lowered; a fix moves the slip path).

### [Issue 7] [`implementation_readiness`, `design_critic`] - Severity: Major
*   **Affected Scope:** Lines 148, 179
*   **Discrepancy Description:** hedging's plaque has no size or position; the figure-description update has no wording rule.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Give the plaque's plan and size; give a fixed wording pattern for the description.

### [Issue 8] [`design_critic`] - Severity: Major
*   **Affected Scope:** Lines 72-80
*   **Discrepancy Description:** Alternatives missing: lettered callouts keyed to the legend, lighting a part when its key is focused, seeded timelines, screenshot diffing.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Add the rows with trade-offs.

### [Issue 9] [`design_critic`, `zoom_out`] - Severity: Major
*   **Affected Scope:** Lines 60-62
*   **Discrepancy Description:** The README sets 11 px for a new machine, not for words added to an existing one; 11.2 px words would be larger than the machine's other captions.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** New words match the size of the machine's existing captions; eventloop, in the 11 px set, uses `textSize(P, 11.2, …)`.

### [Issue 10] [several] - Severity: Nit
*   **Affected Scope:** Various
*   **Discrepancy Description:** Region check empty for the §6 lessons; "first instance" ambiguous; singular/plural mixed; concept vs metaphor words; scope count (24 vs 23); report file name; commands not named; security not mentioned; owner rule unlinked; ringbuffer/deadlines exclusion unexplained.
*   ***AI Suggestion:*** PROPOSE FIX (owner rule: DECLINE — the instruction is the owner's in this session and is not recorded in the repo; the plan says so)
*   ***Proposed Edit:*** Fix each in place.

## Resolution

Auto accept: Issues 1-10 applied (the owner-rule nit declined with a note in the plan).
