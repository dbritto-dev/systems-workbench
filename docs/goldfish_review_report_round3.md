Status: accepted at churn by the owner (open findings kept; resolved during implementation)

# Goldfish Annotated Review Report

**Target:** `docs/machine-review-plan.md` (full file, lines 1-190) — round 3

## Reviewer Status

| Reviewer | Standard | Status |
| --- | --- | --- |
| `design_critic` | feature-spec-standard | completed (0 Blocker, 11 Major, 9 Nit) |
| `implementation_readiness` | implementation-readiness-standard | completed (1 Blocker, 10 Major, 7 Nit) |
| `codebase_details` | implementation-readiness-standard | completed (2 Blocker, 11 Major, 6 Nit) |
| `zoom_out` | zoom-out-standard | completed (0 Blocker, 3 Major, 4 Nit) |

Round verdict: **not clean**. The zoom-out and design reviewers find the plan's structure sound
(goals, alternatives, risks, reuse of existing parts); the two readiness reviewers fail it on
undecided per-word geometry.

## Churn

Two findings sit at the scope of round-2 fixes, and reverting those fixes would answer them:

- **Word placement.** Round 2 replaced a numeric placement rule (judged uncomputable) with the
  README's fallback order. Round 3 finds the fallback order leaves each of the 32 placements
  undecided (readiness B1, codebase M2). Neither form satisfies the readiness standard without
  deciding each word's face, position and size against the real geometry, which means trying
  them in the code.
- **Phase 0 tooling.** Round 2 kept axe (a project requirement) and added `TIMES` and a
  moving/standing tag; round 3 finds `TIMES` unused, the tag used as a gate it was said not to
  be, and the axe runner either out of scope (zoom-out) or underspecified (readiness, codebase).

## Applied this round (factual corrections)

- loadbalancing: the numbers 1–5 are on the counters, not the lanes (codebase B2).
- pagination: the part is the folder rail (`folderRail()`, a kit `track`), not a shelf (codebase B1).
- renderpath: `RACK.y` written as −110 → −118.
- hedging: the dial's footprint includes its base ring (y −49.3 to −26.7); the plaque still clears it.
- The owner's email address removed from the plan (design N1); commit metadata already carries it.

## Open findings by severity

### Blocker
1. Placement of the 32 words is not decided per word (face, anchor, position, size, part type);
   pagination's rail and rolling's flag bases are too small for a word (readiness B1, codebase M2,
   design M7).

### Major
2. The word rule ("the concept after the colon") does not produce several rows (TASKS, POOL,
   TOTAL, HEALTH, SHARED DB, INSTANCES, ROWS); some Spanish words differ from the legend's
   Spanish; `workbench/I18N.md:19` asks machine words to match the panel stat (all three readiness
   and design reviewers).
3. The letter/number exemption contradicts the rejected "letter callouts" alternative (design M1).
4. Legend keys left without a word or an exemption: loadbalancing's turntable arm (lit), pagination's
   dial, counter's tracks (design M3, codebase M6, readiness N16).
5. Singular/plural rule contradicts rows (connpool INSTANCE vs featureflags SERVERS); "lowest
   world x" does not pick among loadbalancing's counters (all four reviewers).
6. Size for the 14 machines with no captions is undefined (readiness M4, codebase M3, design M5).
7. Figure-description edits need wording for parts the label never names (readiness M5).
8. kafkalog's flat lag board has no dimensions, orientation or size; the beam is 2.4 wide and the
   board 26 (readiness M8, codebase M7, design M8).
9. Acceptance checks that cannot be measured: renderpath's "standing part" tag, swr's "2 units"
   gap on live-inserted keys, words wholly hidden pass `check:words` (readiness M7, codebase M11,
   design M6, M9, M10).
10. Phase 0: `TIMES` unused; tag classification for mixed covers; axe runner CLI, timing, scope,
    exact version, baseline (zoom-out M1-M3, readiness M6, M9, M11, codebase M8-M10, design M11).
11. No consolidated file list (package.json, pnpm-lock.yaml, previews) (readiness M10, codebase M1).

### Nit
Document order (Phase 0 after Phases 1-2); `CHROMIUM_PATH=…` placeholder; Spanish shots; stale
`// 114` comment in swr; flat text squashed by projection; baseline script not kept.
