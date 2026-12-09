Status: resolved
# Goldfish Annotated Review Report

**Target:** `docs/machine-review-plan.md` (full file, lines 1-232) — round 1

## Reviewer Status

| Reviewer | Standard | Status |
| --- | --- | --- |
| `design_critic` | feature-spec-standard | completed (3 Blocker, 11 Major, 7 Nit) |
| `implementation_readiness` | implementation-readiness-standard | completed (5 Blocker, 7 Major, 3 Nit) |
| `codebase_details` | implementation-readiness-standard | completed (8 Blocker, 9 Major, 3 Nit) |
| `zoom_out` | zoom-out-standard | completed (1 Blocker, 7 Major, 5 Nit) |

The synthesizer could not spawn reviewers in this session (no Agent tool in its context), so the
reviewers were dispatched directly from the main context and their findings merged here. Findings
raised by more than one reviewer are merged into one issue; the reviewers are listed on each.

Round verdict: **not clean** (Blockers and Majors open). Mode: auto accept.

## Prioritized Findings & AI Suggestions

### [Issue 1] [`zoom_out`, `design_critic`, `implementation_readiness`, `codebase_details`] - Severity: Blocker
*   **Affected Scope:** Lines 50-64, 75-93, 194-207 (§3.2, §4, Phases 1-2)
*   **Discrepancy Description:** The seven new parts come from helpers matched by function name. The code shows the helpers draw different things (`ledger`: a card in races, a drawer chest in poison, pages without plinth in replicalag; `tray`: card stack in pubsub, tile grid in http2, already the kit `bin` in throttle; `screen`: only debounce and swr share a base). `cable` repeats `k.wireSvg`, which breaker, cache, swr, debounce and featureflags already call. `shutter`'s show/hide helper cannot express breaker's animated lift and duplicates `show()` from `src/runtime/dom.ts`. `belt`, `tray` and `hopper` overlap `lane`, `track` and `bin`. The proposed options cannot reproduce the drawings, and their `data-*` names and hiding method are undefined.
*   **Rationale:** The parts would fail the plan's own four-machine bar, grow option sprawl, and change drawings the plan says stay the same.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Verified: `throttle/figure.ts:208` is `kitBin(P, TRAY_BIN)`; `breaker/live.ts:73-76` lifts the shutter with a translate; `cache:212`, `swr:205`, `breaker:220` call `k.wireSvg`. The finding stands.
*   ***Proposed Edit:***
    *   Location: §3.2, §4, §6 Phases 1-2
    *   Change: Remove the seven new parts and Phases 1-2. Add §4 "Alternatives considered" recording why each was rejected (existing `k.wireSvg`, `show()`, `lane`/`track`/`bin`, shapes that differ). Move part consolidation to Non-goals as a later, separate plan built from a shape-based inventory.

### [Issue 2] [`all four`] - Severity: Blocker
*   **Affected Scope:** Lines 18-19, 35, 63-64, 92-93, 229-230
*   **Discrepancy Description:** Success criterion 3 ("used by all of them") cannot be met: `board` (19) is excluded, rack/cabinet/rail/bin/lane/gate copies have no plan, and part options are deferred to "phase 2, not designed up front".
*   **Rationale:** Unmeetable exit test; Zero-Decision violation.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** With Issue 1 fixed, the plan no longer consolidates parts.
*   ***Proposed Edit:***
    *   Location: §1 Success criteria
    *   Change: Delete criterion 3; list consolidation under Non-goals.

### [Issue 3] [`zoom_out`] - Severity: Major
*   **Affected Scope:** Lines 9-11, 189-207
*   **Discrepancy Description:** Phases 1-2 change nothing a reader sees, carry the widest risk, and run before the naming and crowding work.
*   **Rationale:** The reader-facing work is blocked by a tidy-up.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Follows from Issue 1.
*   ***Proposed Edit:***
    *   Location: §6
    *   Change: Order phases as: 0 check tooling, 1 name the parts, 2 crowded machines.

### [Issue 4] [`implementation_readiness`, `codebase_details`] - Severity: Blocker
*   **Affected Scope:** Lines 47-48, 209-215, 231-232
*   **Discrepancy Description:** Phase 3 gives no per-machine part list, English/Spanish words, face or placement; it names `labelPlate`, which carries no text; base-plate widening is "decided per machine".
*   **Rationale:** Zero-Decision Rule.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The parts to name can be taken from each lesson's own legend (`plate.keys` in `page.ts`), which is checkable.
*   ***Proposed Edit:***
    *   Location: new §5 table and Phase 1
    *   Change: One row per machine: the parts its legend names (raised/flat keys), the engraved word in English and Spanish, and the face it goes on; a fixed placement rule using `faceText`, then `plaque`/`sign`, in the README's fallback order; no plate widening in this phase.

### [Issue 5] [`implementation_readiness`, `codebase_details`] - Severity: Blocker
*   **Affected Scope:** Lines 217-221; rows 20, 34, 48, 56, 57, 86
*   **Discrepancy Description:** Phase 4 offers either/or fixes ("move the stacks or the board", "move the arm or the word", "wider plate or fewer tubes") or only symptoms.
*   **Rationale:** Zero-Decision Rule.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: new §6 table and Phase 2
    *   Change: One decided change per machine with the constants it touches and its acceptance check.

### [Issue 6] [`codebase_details`, `zoom_out`, `design_critic`] - Severity: Blocker
*   **Affected Scope:** Lines 20, 47-48, 78, 212
*   **Discrepancy Description:** The plan aims new words at the 9 px floor. `tools/text-size.cjs` holds `queues`, `eventloop`, `rrf`, `hybrid` to 11 px, and `src/lessons/README.md` says new text aims for 11 px via `k.textSize(P, 11.2, { width })`. The floor is applied by `figureSvg`/`textFloor`, not by `faceText`.
*   **Rationale:** eventloop is a P1 machine; 9 px words would fail `text-size`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Verified in `text-size.cjs` and the README.
*   ***Proposed Edit:***
    *   Location: §3.1, Phase 1
    *   Change: New words use `k.textSize(P, 11.2, { width: WIDTH })`; the 9 px floor stays a safety net.

### [Issue 7] [`codebase_details`, `design_critic`, `implementation_readiness`] - Severity: Blocker
*   **Affected Scope:** Lines 20-21, 199, 205-207, 221
*   **Discrepancy Description:** axe has no runner in the repo and `tsc` has no dependency or script (and every lesson file is `// @ts-nocheck`). `check:words` samples one moment, skips wholly covered words, and cannot tell a fixed cover from a moving one, so criterion 2 and the hedging fix cannot be verified.
*   **Rationale:** Checks the plan requires cannot be run.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Verified: `package.json` has no axe or typescript; the axe runner used so far lives outside the repo.
*   ***Proposed Edit:***
    *   Location: new Phase 0
    *   Change: Add `tools/axe-check.cjs` (axe-core as a dev dependency, script `check:a11y`); drop `tsc` from the criteria and say why; extend `check:words` to sample at several moments (`TIMES`), report a covered word with whether the cover is fixed or moving, and fail on a word cut or hidden by a fixed part.

### [Issue 8] [`codebase_details`, `design_critic`, `implementation_readiness`, `zoom_out`] - Severity: Blocker
*   **Affected Scope:** Lines 27-37, 100-187
*   **Discrepancy Description:** Factual errors: kit-part counts double-count aliased imports (cache 7 vs 5, queues 16 vs 12, …) and miss `timing`'s second import; `neuron` imports `basePlate` from `board.ts`; "12 machines draw their own cabinet" is 8; "36 parts" is not reproducible; the six "unused" parts are geometry helpers, not names the live code finds; "lessons 1 to 23 predate `faceText`" is false (loadbalancing, ratelimit import it).
*   **Rationale:** The baseline must be checkable.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Verified against the imports.
*   ***Proposed Edit:***
    *   Location: §2, §5
    *   Change: Remove the kit-part column and the unsupported claims; keep only measured facts with how they were measured.

### [Issue 9] [`codebase_details`, `design_critic`, `implementation_readiness`] - Severity: Blocker
*   **Affected Scope:** Lines 15, 28-29, 43-48, 97-98, 211
*   **Discrepancy Description:** "Word" and "main parts" are undefined; the counts treat lane numbers and station letters inconsistently with "ms"; criterion 1 covers every machine while the work covers 18, leaving machines with exactly three words unchecked.
*   **Rationale:** Selection of the P1 set and criterion 1 depend on these definitions.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: §1, §2
    *   Change: Define a main part as a part named in a raised or flat key of the lesson's legend; define the check as "each main part's name appears on the machine"; scope criterion 1 to the machines this plan changes, and add an audit of the other 68 to Non-goals as the next plan's input.

### [Issue 10] [`implementation_readiness`, `codebase_details`] - Severity: Major
*   **Affected Scope:** Lines 3-5
*   **Discrepancy Description:** No list of files to create or modify; extra lesson files (`renderpath/shapes.ts`, `breaker/blade.ts`, `neuron/board.ts`) and previews are out of scope as written.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:*** Add a "Files" list per phase.

### [Issue 11] [`implementation_readiness`, `design_critic`, `codebase_details`] - Severity: Major
*   **Affected Scope:** Lines 214, 220, 231-232
*   **Discrepancy Description:** Figure descriptions (`label:` in `buildFigure`) must follow any move, not only renames; widening a plate lowers the scale, changes floored text, lens regions (`plate.regions`, 285×285) and the 11 px set.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** README line 234 requires the label to place parts where they are drawn.
*   ***Proposed Edit:*** Phase 1 and 2 update both labels when a part moves; Phase 2 reruns `text-size` and the lens check after any plate or WIDTH change; Risks lists the scale effect.

### [Issue 12] [`all four`] - Severity: Major
*   **Affected Scope:** Lines 77-79, 198, 213
*   **Discrepancy Description:** The parts list is in `workbench/README.md`, not `src/lessons/README.md`; new parts need a gallery entry; `labelPlate` carries no text.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Verified (`parts.mjs:36-43`, `workbench/README.md:26-72`). With no new parts, only the `labelPlate` point remains in the plan.
*   ***Proposed Edit:*** Name plates use `plaque` or `sign`; any future part goes in `workbench/README.md` and the gallery.

### [Issue 13] [`design_critic`] - Severity: Major
*   **Affected Scope:** Lines 7-21
*   **Discrepancy Description:** No Non-goals section.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Required by the feature-spec standard.
*   ***Proposed Edit:*** Add Goals / Non-goals.

### [Issue 14] [`design_critic`] - Severity: Major
*   **Affected Scope:** Lines 191-207
*   **Discrepancy Description:** No rollback or commit granularity; no rule for comparing screenshots.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:*** One commit per machine; rollback is `git revert` of that commit; screenshots by `tools/shot.cjs` before and after, reviewed by eye (the change is meant to be visible).

### [Issue 15] [`implementation_readiness`, `design_critic`, `codebase_details`] - Severity: Major
*   **Affected Scope:** Row 85 (line 186)
*   **Discrepancy Description:** `neuron`'s row names no contract or deliverable.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** neuron draws its words in `board.ts` and opts out of the lens; it has nothing to fix.
*   ***Proposed Edit:*** Remove the row.

### [Issue 16] [`codebase_details`] - Severity: Major
*   **Affected Scope:** Lines 85-86 (`screen`)
*   **Discrepancy Description:** debounce uses `rawText`, which the README says must stay byte for byte.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Resolved by removing `screen` (Issue 1).
*   ***Proposed Edit:*** None beyond Issue 1.

### [Issue 17] [`codebase_details`] - Severity: Nit
*   **Affected Scope:** Lines 191-192
*   **Discrepancy Description:** "the author and committer rules of the repo" are not defined in the repo.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** The rule is the owner's standing instruction; state it in the plan.
*   ***Proposed Edit:*** Author `dbritto-dev`, committer `Claude <noreply@anthropic.com>`, pushed to `main`.

### [Issue 18] [`codebase_details`] - Severity: Nit
*   **Affected Scope:** Line 212
*   **Discrepancy Description:** Spanish strings should follow `workbench/I18N.md`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Reference it.

### [Issue 19] [`codebase_details`] - Severity: Nit
*   **Affected Scope:** Lines 205-206
*   **Discrepancy Description:** `site-check` already runs the text-size measurement.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Keep `text-size` only where its 11 px set or close-up output is needed; say so.

### [Issue 20] [`zoom_out`, `implementation_readiness`, `design_critic`] - Severity: Nit
*   **Affected Scope:** Lines 95-187, 77-78, 89, 91
*   **Discrepancy Description:** The 86-row table is mostly "No change planned"; signature conventions inconsistent (`cable`, `wb.` vs `WB.`).
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Keep tables only for machines that change; signatures removed with Issue 1.

## Resolution

Auto accept: all 20 PROPOSE FIX items applied to the plan (Issue 16 resolved through Issue 1).
No CONTEST, ESCALATE or DECLINE items.
