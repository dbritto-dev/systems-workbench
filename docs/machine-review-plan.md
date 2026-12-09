# Machine Review Plan: the 86 workbench machines

Status: draft for review. Scope: every machine in `src/lessons/<slug>/figure.ts` (the drawing) and
`live.ts` (what moves), and the shared kit in `workbench/parts.mjs`, `workbench/kit.mjs` and
`src/runtime/wb.ts`. Lesson text (`page.ts`) is in scope only where a machine change renames a part.

## 1. Goal

Each lesson teaches one systems idea through one simulated machine. A reader should be able to
look at the machine, name its parts, and see the idea happen. This plan says which machines fall
short of that today, which shared parts the kit is missing, and the order of work to fix both.

Success means:

1. Every machine names its main parts on the machine itself, not only in the legend under it.
2. No word on a machine is covered by a fixed part or runs into another word (the `check:words`
   tool reports no pairs; any "cut" it lists is a moving part passing on purpose).
3. A drawing element that four or more machines draw by hand is a shared kit part, used by all of
   them.
4. Every existing check still passes on every lesson: `site-check`, `text-size` (9 px floor),
   `check:words`, axe (WCAG 2.2 AA), and `tsc` with no new errors.

## 2. Where the machines stand

Measured on the build of commit `ebc0d39`.

- 86 lessons, 114 to 333 lines of `figure.ts` each (`neuron` keeps its figure elsewhere).
- Words drawn on the machine at first paint (not counting counter digits): none on 14 machines,
  one or two on 4 more, three or more on 68.
  The early machines (lessons 1 to 23) were built before the kit had `faceText` and lean on the
  legend; the later ones engrave part names.
- The kit has 36 parts. `basePlate` is used by 85 machines, `faceText` by 54, `digitCounter` by 51.
  Six parts are used by no machine (`dialNeedle`, `meterNeedle`, `rackSlot`, `binSlots`,
  `cabinetDrawer`, `railSlot`); they are building blocks the live code finds by name.
- 12 machines draw their own cabinet although `cabinet()` exists (5 use it).
- The last review (commit `ebc0d39`) fixed covered and crowded words in 21 machines and confirmed
  that every experiment's answer matches the result computed at build.

## 3. Findings across machines

### 3.1 Machines with no names on them

`async`, `concurrency`, `connpool`, `counter`, `featureflags`, `hashring`, `loadbalancing`,
`pagination`, `parallelism`, `probes`, `pubsub`, `ratelimit`, `retrystorm`, `rolling` draw no word
(counter digits aside). `breaker` (TRUNK), `cache` (1 MIN), `eventloop` (ms) and `broadcast` (two
labels) draw one or two. A reader of these lessons must match shapes to the legend by
position. Fix: engrave the name of each part the lesson text refers to, with `faceText` at the
9 px floor, on the part itself.

### 3.2 Hand-drawn parts that repeat

Local helpers with the same job, by name, across `figure.ts` files:

| Helper | Machines | What it draws |
|---|---|---|
| `belt` | cardinality, contextual, eventloop, frames, virtualization, replicalag, sampling | a long low slab with ribs or slots across it, things ride on top |
| `tray` | 14 (pubsub, ratelimit, rolling, eventloop, throttle, queues, contextual, ringbuffer, http2, clocks, fencing, wal, bloom, …) | a slab with an inset rim, optional divider and counter on its front |
| `screen` | debounce, frames, swr, waterfalls | a stand and a panel with fields; debounce and swr are near copies |
| `hopper` | eventloop, hashring, hybrid, passwords | a box with an inset mouth that things drop into |
| `ledger` | guarantees, poison, races, replicalag | an open book on a plinth, ruled pages, a title |
| `cable` | breaker, cache, swr, timing | a wire along the plate between two parts, through bends |
| `shutter` | breaker, injection, loadbalancing, probes | a slatted panel that closes a lane or a face |
| `board` | 19 | a raised panel with lines of text; the shapes differ too much to share |
| `rack`, `cabinet`, `rail`, `bin`, `lane`, `gate` | 9 to 12 each | already parts in the kit; these machines predate them or need options the parts lack |

### 3.3 Crowded or covered machines still open

- `kafkalog`: the gantry's boards overlap the cars under them.
- `renderpath`: tags, tubes, dials and the walker share a small strip.
- `swr`: four cache columns, two cards each, gauges and counters on one rack.
- `decisions`: the gate arm, lying down, crosses PARSER.
- `stacks`: the posts of the undo and redo stacks cross the DOCUMENT letters behind them.
- `hedging`: rail bars cross PASS/PASE at some moments.

## 4. New kit parts

Each part goes in `workbench/parts.mjs`, takes the projection `P` first and an options object,
returns an SVG string, follows the 9 px text floor through `faceText`, and gets a line in the parts
list of `src/lessons/README.md`. Names the live code finds go in `data-*` attributes as today.

1. `belt(P, { x0, x1, y, d, z, h, ribs, pitch, slots, name })`: the base slab, ribs or slot
   outlines every `pitch`, an optional chevron direction. Replaces 7 local helpers.
2. `tray(P, { x, y, w, d, z, h, rim, dividers, counter, label, name })`: slab with inset rim,
   dividers at given x, an optional `digitCounter` and label on the front. Replaces 14.
3. `screen(P, { stand, panel, fields: [{ name, label, z0, z1 }], face })`: stand, panel, named
   fields each with its label a line above it (spacing from the floored size). Replaces 4.
4. `hopper(P, { x, y, w, d, z, h, mouth, label })`. Replaces 4.
5. `ledger(P, { x, y, w, d, h, lines, title })`: plinth, open book, ruled lines. Replaces 4.
6. `cable(P, points, { tone, name })`: a wire through world points. Replaces 4.
7. `shutter(P, { x, y, w, z0, z1, face, slats, name, closed })`: a slatted panel, shown or hidden
   by `wb.ts`. Replaces 4; gets a `wb.shutter(root, name).set(closed)` helper.
8. Options added to existing parts where a machine draws its own copy only for a missing option:
   to be listed per machine during phase 2, not designed up front.

## 5. Per-machine plan

"Words" counts the words drawn at first paint in English, not counting counter digits. "Kit parts" counts the distinct parts
imported from `parts.mjs`. P1 marks a machine with fewer than three words today.

| # | Machine | Area | Words | Kit parts | Local helpers a new part replaces | Planned change |
|---|---|---|---|---|---|---|
| 1 | cache | Data | 1 | 7 | cable | P1: name the main parts on the machine. Move to the shared `cable` part. |
| 2 | pubsub | Messaging | 0 | 3 | tray | P1: name the main parts on the machine. Move to the shared `tray` part. |
| 3 | loadbalancing | Traffic | 0 | 7 | shutter | P1: name the main parts on the machine. Move to the shared `shutter` part. |
| 4 | breaker | Resilience | 1 | 3 | cable, shutter | P1: name the main parts on the machine. Move to the shared `cable`, `shutter` part. |
| 5 | ratelimit | Traffic | 0 | 4 | tray | P1: name the main parts on the machine. Move to the shared `tray` part. |
| 6 | retrystorm | Resilience | 0 | 1 | — | P1: name the main parts on the machine. |
| 7 | hashring | Data | 0 | 3 | hopper | P1: name the main parts on the machine. Move to the shared `hopper` part. |
| 8 | canary | Delivery | 3 | 3 | — | No change planned. |
| 9 | bluegreen | Delivery | 3 | 6 | — | No change planned. |
| 10 | rolling | Delivery | 0 | 2 | tray | P1: name the main parts on the machine. Move to the shared `tray` part. |
| 11 | indexes | Data | 31 | 5 | — | No change planned. |
| 12 | pagination | Data | 0 | 7 | — | P1: name the main parts on the machine. |
| 13 | concurrency | Concurrency | 0 | 3 | — | P1: name the main parts on the machine. |
| 14 | parallelism | Concurrency | 0 | 3 | — | P1: name the main parts on the machine. |
| 15 | async | Concurrency | 0 | 3 | — | P1: name the main parts on the machine. |
| 16 | eventloop | Concurrency | 1 | 3 | belt, hopper, tray | P1: name the main parts on the machine. Move to the shared `belt`, `hopper`, `tray` part. |
| 17 | races | Concurrency | 3 | 3 | ledger | Move to the shared `ledger` part. |
| 18 | broadcast | Distributed | 2 | 1 | — | P1: name the main parts on the machine. |
| 19 | gossip | Distributed | 3 | 2 | — | No change planned. |
| 20 | kafkalog | Messaging | 4 | 3 | — | Rework the gantry: its boards overlap the cars under them. |
| 21 | counter | Distributed | 0 | 3 | — | P1: name the main parts on the machine. |
| 22 | featureflags | Delivery | 0 | 3 | — | P1: name the main parts on the machine. |
| 23 | probes | Resilience | 0 | 3 | shutter | P1: name the main parts on the machine. Move to the shared `shutter` part. |
| 24 | outbox | Messaging | 6 | 6 | — | No change planned. |
| 25 | idempotency | Resilience | 4 | 2 | — | No change planned. |
| 26 | sagas | Distributed | 11 | 2 | — | No change planned. |
| 27 | nplusone | Data | 11 | 2 | — | No change planned. |
| 28 | stampede | Data | 9 | 4 | — | No change planned. |
| 29 | connpool | Data | 0 | 1 | — | P1: name the main parts on the machine. |
| 30 | cardinality | Observability | 4 | 2 | belt | Move to the shared `belt` part. |
| 31 | debounce | Frontend | 7 | 1 | screen | Move to the shared `screen` part. |
| 32 | throttle | Frontend | 5 | 4 | tray | Move to the shared `tray` part. |
| 33 | queues | Fundamentals | 7 | 16 | tray | Move to the shared `tray` part. |
| 34 | stacks | Fundamentals | 16 | 5 | — | The undo/redo posts cross the DOCUMENT letters; move the stacks or the board. |
| 35 | bm25 | Search | 6 | 7 | — | No change planned. |
| 36 | semantic | Search | 6 | 4 | — | No change planned. |
| 37 | rrf | Search | 5 | 9 | — | No change planned. |
| 38 | hybrid | Search | 12 | 12 | hopper | Move to the shared `hopper` part. |
| 39 | contextual | Search | 15 | 10 | belt, tray | Move to the shared `belt`, `tray` part. |
| 40 | hashtable | Fundamentals | 6 | 5 | — | No change planned. |
| 41 | heap | Fundamentals | 5 | 4 | — | No change planned. |
| 42 | ringbuffer | Fundamentals | 11 | 6 | tray | Move to the shared `tray` part. |
| 43 | latency | Fundamentals | 17 | 6 | — | No change planned. |
| 44 | percentiles | Fundamentals | 18 | 5 | — | No change planned. |
| 45 | bigo | Fundamentals | 7 | 11 | — | No change planned. |
| 46 | deadlines | Traffic | 14 | 7 | — | No change planned. |
| 47 | shedding | Traffic | 13 | 10 | — | No change planned. |
| 48 | hedging | Traffic | 12 | 10 | — | Rail bars cross PASS/PASE at some moments. |
| 49 | http2 | Traffic | 3 | 9 | tray | Move to the shared `tray` part. |
| 50 | fairqueue | Traffic | 9 | 9 | — | No change planned. |
| 51 | frames | Frontend | 24 | 14 | belt, screen | Move to the shared `belt`, `screen` part. |
| 52 | layout | Frontend | 16 | 7 | — | No change planned. |
| 53 | virtualization | Frontend | 12 | 9 | belt | Move to the shared `belt` part. |
| 54 | rerenders | Frontend | 26 | 6 | — | No change planned. |
| 55 | waterfalls | Frontend | 29 | 8 | screen | Move to the shared `screen` part. |
| 56 | renderpath | Frontend | 23 | 11 | — | Give the strip and tubes more room (wider plate or fewer tubes in view). |
| 57 | swr | Frontend | 43 | 8 | cable, screen | Move to the shared `cable`, `screen` part. Give the cache rack more room. |
| 58 | optimistic | Frontend | 10 | 9 | — | No change planned. |
| 59 | quorum | Distributed | 15 | 8 | — | No change planned. |
| 60 | replicalag | Distributed | 16 | 9 | belt, ledger | Move to the shared `belt`, `ledger` part. |
| 61 | clocks | Distributed | 16 | 8 | tray | Move to the shared `tray` part. |
| 62 | fencing | Distributed | 12 | 11 | tray | Move to the shared `tray` part. |
| 63 | election | Distributed | 32 | 9 | — | No change planned. |
| 64 | twophase | Distributed | 17 | 10 | — | No change planned. |
| 65 | isolation | Data | 29 | 10 | — | No change planned. |
| 66 | wal | Data | 14 | 13 | tray | Move to the shared `tray` part. |
| 67 | lsm | Data | 18 | 9 | — | No change planned. |
| 68 | bloom | Fundamentals | 10 | 5 | tray | Move to the shared `tray` part. |
| 69 | guarantees | Messaging | 23 | 9 | ledger | Move to the shared `ledger` part. |
| 70 | poison | Messaging | 9 | 11 | ledger | Move to the shared `ledger` part. |
| 71 | consumers | Messaging | 21 | 11 | — | No change planned. |
| 72 | burnrate | Observability | 11 | 11 | — | No change planned. |
| 73 | sampling | Observability | 11 | 9 | belt | Move to the shared `belt` part. |
| 74 | histograms | Observability | 17 | 5 | — | No change planned. |
| 75 | autoscaling | Traffic | 17 | 8 | — | No change planned. |
| 76 | bulkheads | Resilience | 17 | 8 | — | No change planned. |
| 77 | shutdown | Delivery | 16 | 10 | — | No change planned. |
| 78 | gitops | Delivery | 28 | 9 | — | No change planned. |
| 79 | passwords | Security | 12 | 7 | hopper | Move to the shared `hopper` part. |
| 80 | tokens | Security | 7 | 12 | — | No change planned. |
| 81 | timing | Security | 14 | 6 | cable | Move to the shared `cable` part. |
| 82 | csrf | Security | 31 | 9 | — | No change planned. |
| 83 | injection | Security | 15 | 6 | shutter, tray | Move to the shared `shutter`, `tray` part. |
| 84 | backups | Resilience | 19 | 6 | — | No change planned. |
| 85 | neuron | AI | 13 | 0 | — | Its figure lives outside `figure.ts` (a 4-line file); check it follows the same contract. |
| 86 | decisions | AI | 15 | 5 | — | The lying gate arm crosses PARSER; move the arm or the word. |

## 6. Detailed Implementation Plan

Work goes in phases; each phase is one or more commits pushed to `main`, with the author and
committer rules of the repo, and leaves every check passing.

### Phase 1: new parts (no machine changes yet)

1. Add `belt`, `tray`, `screen`, `hopper`, `ledger`, `cable`, `shutter` to `parts.mjs`, and the
   `shutter` helper to `src/runtime/wb.ts`.
2. Add each to the parts list in `src/lessons/README.md` with a one-line example.
3. Verify: build, `tsc`. No machine output changes, so previews stay as they are.

### Phase 2: move machines onto the new parts

1. One commit per part: replace the local helper in every machine that has it, keeping the
   drawing the same unless the old copy had a known flaw.
2. Verify per commit: build, then for the changed lessons `check:words`, `text-size`,
   `site-check`, axe; compare a screenshot of each changed machine before and after; refresh its
   previews (`workbench/collection/previews.cjs`, one slug per run).

### Phase 3: name the parts on the unnamed machines (P1)

1. For each of the 18 machines with fewer than three words, list the parts the lesson text names,
   and engrave each on its part (English and Spanish, neutral Latin American Spanish).
2. Where a part has no face wide enough for its name at 9 px, add a plate (`labelPlate`) next to it.
3. Update each lesson's figure description (`label:` in `buildFigure`) if a part is renamed.
4. Verify as in phase 2.

### Phase 4: the crowded machines

1. `kafkalog`, `renderpath`, `swr`, `decisions`, `stacks`, `hedging`: re-lay each so no fixed part
   covers a word; widen the base plate where the layout needs it.
2. Verify as in phase 2, and run `check:words` on all 86 lessons at the end.

## 7. Risks and open questions

- Moving a machine onto a shared part can shift it by a fraction of a unit and change what covers
  what. Each phase-2 commit is checked with `check:words` and a before/after screenshot.
- The live code finds parts by `data-*` names. A shared part must keep the names each machine's
  `live.ts` uses, or the `live.ts` changes in the same commit.
- `board` (19 machines) is left out of the new parts: the boards differ in shape and content. A
  later pass can decide if a common core exists.
- Engraving names on early machines may crowd them. If a machine has no room, the plan for it is
  a wider base plate, decided per machine in phase 3.
