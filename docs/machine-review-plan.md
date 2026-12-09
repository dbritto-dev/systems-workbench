# Machine Review Plan: the 86 workbench machines

Status: draft, revised after Goldfish review round 1 (`docs/goldfish_review_report.md`).
Scope: the drawing code of 24 machines (`src/lessons/<slug>/figure.ts` and the lesson-side drawing files
named in §7), three check tools, and the previews of the changed machines.

## 1. Goals and non-goals

Each lesson teaches one systems idea through one simulated machine. A reader should be able to
look at the machine, name its parts, and see the idea happen.

### Goals

1. The 18 machines listed in §5 name their main parts on the machine itself.
2. The 6 machines listed in §6 have no word covered by a fixed part.
3. The checks can prove both: Phase 0 gives `check:words` the power to tell a fixed cover from a
   moving one at several moments, and puts the accessibility check in the repo.

### Definitions

- **Word:** a drawn `<text>` in the figure, read at first paint in English, whose content has two
  or more letters and is not only a unit (`ms`, `s`, `/s`, `%`). Single letters (station letters,
  lane numbers) and counter digits are not words. `tools/part-names.cjs` (Phase 0) prints the
  words of each machine; §2 and §5 use its output.
- **Main part:** a part named in a `raised` or `flat` key of the lesson's legend (`plate.keys` in
  `page.ts`). `lit` keys name states, not parts. A group of six or more identical instances with
  no shared base (broadcast's 25 relay stations) is named by the legend only.
- **Named:** the part's name, or its plain synonym given in §5, is drawn on the part or directly
  in front of it (src/lessons/README.md, "Machine conventions").

### Non-goals

- New kit parts, and moving machines onto shared parts. Round 1 showed that the helpers grouped
  by name draw different shapes, and that the common cases are already covered by `k.wireSvg`,
  `show()` (`src/runtime/dom.ts`), `lane`, `track` and `bin` (see §4). A later plan can take this
  on from an inventory built by shape and live behaviour.
- Auditing the other 68 machines against the main-part rule. `tools/part-names.cjs` makes that
  audit possible; it is the input of the next plan.
- Lesson text, simulations (`sim.ts`), experiments, and `neuron` (its words live in `board.ts`,
  and it has no open issue).

## 2. Where the machines stand

Measured on the build of commit `ebc0d39` with the word rule above.

- 86 lessons. 14 machines draw no word: async, concurrency, connpool, counter, featureflags,
  hashring, loadbalancing, pagination, parallelism, probes, pubsub, ratelimit, retrystorm,
  rolling. 4 draw one or two: breaker (TRUNK), cache (1 MIN), eventloop (ms — a unit, so none by
  the rule), broadcast (MSGS / VALUE, MAX). These 18 are §5.
- `check:words` on all 86 lessons reports no overlapping pair. It lists partly covered words in
  ringbuffer, deadlines, renderpath (moving parts passing) and in decisions, stacks, hedging
  (fixed parts or rails); kafkalog's lag boards cover the cars under them, which the tool cannot
  see because the cars are moving groups. These are §6, with renderpath and swr, which are
  crowded enough that a reader has to search for each part.
- The last review (commit `ebc0d39`) confirmed that every experiment's answer matches the result
  computed at build.

## 3. Constraints every change follows

- Text size: new words use `k.textSize(P, 11.2, { width: WIDTH })`, the size the README sets for
  new text; the 9 px floor (`figureSvg` → `textFloor`) stays a safety net. eventloop is in the
  11 px set of `tools/text-size.cjs` (`FULL`) and must pass it.
- Spanish: neutral Latin American Spanish, following `workbench/I18N.md`; both languages through
  `t(en, es)`.
- Figure description: when a word or part moves, the `label:` of `buildFigure` is updated in both
  languages so it still places every part where it is drawn (src/lessons/README.md, line 234).
- Live code: no `data-*` name a `live.ts` reads is renamed or removed.
- Commits: one commit per machine, author `dbritto-dev <dbritto.dev@gmail.com>`, committer
  `Claude <noreply@anthropic.com>`, pushed straight to `main` (the owner's standing rule). Rollback
  is `git revert` of that machine's commit.

## 4. Alternatives considered

| Option | Decision | Why |
| --- | --- | --- |
| Seven new parts (`belt`, `tray`, `screen`, `hopper`, `ledger`, `cable`, `shutter`) | Rejected | Grouped by helper name; the shapes differ (`ledger` is a card in races, a drawer chest in poison); `cable` is already `k.wireSvg`; `shutter` cannot express breaker's animated lift and repeats `show()`; `tray`/`hopper` overlap `bin` (throttle's tray is already `bin`); `belt` overlaps `lane`/`track`. |
| One inset-slab primitive (`slabOf` + inset `planOutline`, 211 uses in 73 files) | Deferred | Code tidy-up with no change a reader sees; belongs to the later consolidation plan. |
| Name parts through a wider legend only | Rejected | The legend already names them; readers must match shapes to it by position, which is the problem. |
| Name parts with `labelPlate` | Rejected | `labelPlate` draws rule lines that stand for text and takes no words (`parts.mjs:36-43`). `plaque` and `sign` carry text. |
| Widen every crowded machine's plate | Rejected as a default | A wider plate lowers the scale; every word shrinks and the floor then widens it, the lens regions move, and 11 px lessons can fail. Used only where §6 says so, with the checks in Phase 2. |

## 5. Phase 1 table: parts to name

Placement rule, applied in order; the first that fits is used:

1. On the part's front face (the `y` face toward the reader), start-anchored 1.5 units from its
   left edge, baseline 1.2 units above its bottom edge.
2. If the word is wider than that face less 3 units, or the face is lower than the word's cap
   height plus 2.4: on the part's top face along `x`, 1.5 units in from its front edge.
3. Otherwise a `plaque` on the base plate directly in front of the part, as wide as the word plus
   4 units.

A word that still collides after rule 3 stops work on that machine and is reported; no other
fallback is improvised.

| Machine | Part (legend key) | English | Spanish |
| --- | --- | --- | --- |
| async | Order desk | ORDER DESK | MOSTRADOR |
| async | Kitchen range | KITCHEN | COCINA |
| concurrency | Pans | PANS | SARTENES |
| concurrency | Knobs | TIMERS | TEMPORIZADORES |
| connpool | Hotels | HOTEL | HOTEL |
| connpool | Booths | BOOTH | CASETA |
| connpool | Terminal | DATABASE | BASE DE DATOS |
| connpool | Ranks | CAB RANK | PARADA |
| counter | Branches | BRANCH | SUCURSAL |
| counter | Register (flat key) | REGISTER | REGISTRO |
| featureflags | Stages | SERVER | SERVIDOR |
| featureflags | Console | CONSOLE | CONSOLA |
| hashring | Turntable | HASH RING | ANILLO |
| hashring | Drum | MODULO | MÓDULO |
| loadbalancing | Counters | SERVERS | SERVIDORES |
| loadbalancing | Lanes | QUEUES | COLAS |
| pagination | Folders | ROWS | FILAS |
| pagination | Dial on the carriage | ROWS READ | FILAS LEÍDAS |
| parallelism | Workbenches | CORE | NÚCLEO |
| parallelism | Packing station | SERIAL | SERIAL |
| probes | Inspector's board | INSPECTOR | INSPECTOR |
| probes | Supply pipes (warehouse) | WAREHOUSE | ALMACÉN |
| pubsub | Press | PUBLISHER | PUBLICADOR |
| pubsub | Hub and tubes | BROKER | BROKER |
| ratelimit | Coin tube | BUCKET | CUBETA |
| retrystorm | Window | SERVER | SERVIDOR |
| retrystorm | Waiting garden | BACKOFF | ESPERA |
| rolling | Old version bays | OLD | VIEJA |
| rolling | New version | NEW | NUEVA |
| rolling | Readiness flag | READY | LISTO |
| breaker | Operator positions | THREADS | HILOS |
| breaker | Knife switch | BREAKER | INTERRUPTOR |
| cache | Card rack | CACHE | CACHÉ |
| cache | Archive chest | DATABASE | BASE DE DATOS |
| eventloop | Conveyor | MACROTASKS | MACROTAREAS |
| eventloop | Tray at the operator's hand | MICROTASKS | MICROTAREAS |
| broadcast | Wires and gauges | already named (MSGS / VALUE, MAX); relay stations exempt (25 instances, no base) | — |

Where a part repeats (connpool's hotels, featureflags' four stages, parallelism's benches), the
word goes on the first instance from the left only.

## 6. Phase 2 table: crowded machines

| Machine | Problem | Decided change | Acceptance |
| --- | --- | --- | --- |
| kafkalog | Lag boards on the gantries cover the cars under them | Move each consumer's lag board off its gantry to the plate in front of the tracks, at the consumer's x, 6 units in front of the front track, with a 0.4-wide line up to the consumer's marker; the gantry posts stay | No car number covered at any sampled moment |
| renderpath | Tags, tubes, dials and walker crowd one strip | Move the tube rack back 8 units (`RACK.y − 8` in `renderpath/shapes.ts`) and deepen the base plate by 8 | `check:words` reports no cut on tube labels; `text-size` passes |
| swr | Four cache columns, cards, gauges and counters on one rack | Widen `COL_W` from 40 to 44 and the base plate by 12 in `x` | No pair or fixed cut; `text-size` passes |
| decisions | The lying gate arm crosses PARSER | Move the gate's pivot post and arm to `GATE.x + 2`; PARSER stays end-anchored at the gate's right end | PARSER not cut at any sampled moment |
| stacks | The undo/redo posts cross the DOCUMENT letters | Raise the document's letter strip above the posts' tops: `DOC_H` 30 → 40, letters at z 29–37, the DOCUMENT label 2 units above them | No document letter cut by a fixed part |
| hedging | Rail bars cross PASS/PASE | Move the word to a `plaque` on the pass's top face, centred on the pass | No cut at any sampled moment |

If a decided change fails its acceptance check, work on that machine stops and the failure is
reported; the plan is revised before trying anything else.

## 7. Detailed Implementation Plan

### Phase 0: check tooling

Files:
- Create `tools/axe-check.cjs` (axe WCAG 2.2 A/AA on given lessons, English and Spanish, light
  and dark, at 1100 and 390 px); add `axe-core` to `devDependencies` and the script
  `check:a11y` to `package.json`.
- Modify `tools/text-overlap.cjs`: sample at the moments in `TIMES` (default `1.5,4,8` seconds);
  for each covered word, say whether the cover is fixed or inside a moved group; exit 1 on any
  pair or any word cut or wholly hidden by a fixed part; list moving covers without failing.
- Create `tools/part-names.cjs`: print, per lesson, the words drawn at first paint by the rule in
  §1.

Checks: run all three tools on all 86 lessons against a served build; record the baseline output
in the commit message. `tsc` is not used: every lesson file starts with `// @ts-nocheck` and the
kit is JavaScript, so it would check none of the changed code.

### Phase 1: name the parts (§5)

Files: `src/lessons/<slug>/figure.ts` for the 17 machines with words to add (broadcast needs
none), plus `breaker/blade.ts` if a breaker word lands on the blade; the two preview images per
machine in `workbench/collection/previews/`.

Per machine, one commit:
1. Add each word by the placement rule, sized by `k.textSize(P, 11.2, { width: WIDTH })`.
2. Update the figure description in both languages.
3. Build, then run on that lesson: `check:site`, `check:words`, `check:a11y`, and
   `tools/text-size.cjs` (needed for its 11 px set and close-up numbers, which `check:site` does
   not print).
4. Take `tools/shot.cjs` screenshots before and after in light and dark, and look at both: the
   change is meant to be visible, so the comparison is by eye for anything other than the new
   words.
5. Refresh the previews (`workbench/collection/previews.cjs`, one slug per run).

### Phase 2: crowded machines (§6)

Files: `src/lessons/{kafkalog,renderpath,swr,decisions,stacks,hedging}/figure.ts`, plus
`renderpath/shapes.ts` for the tube rack and the matching `live.ts` where a moved part is
animated (kafkalog's lag boards, decisions' gate arm); their previews.

Per machine, one commit, with steps 2 to 5 of Phase 1. A machine whose base plate changes also
reruns `tools/text-size.cjs` and checks that every `plate.regions` box still fits the 285 × 285
close-up.

### Phase 3: whole-collection check

Run `check:site`, `check:words`, `check:a11y` and `tools/text-size.cjs` on all 86 lessons. Done
when all pass.

## 8. Risks

- **Scale:** deepening or widening a plate (renderpath, swr) lowers the figure's scale. Mitigation:
  Phase 2 reruns `text-size` and the region check; a failure stops that machine (§6).
- **Crowding from new words:** a word added to a small machine can collide. Mitigation: the
  placement rule and the stop rule in §5.
- **Live code:** moving kafkalog's lag boards and decisions' gate arm touches what `live.ts`
  animates. Mitigation: the same commit updates `live.ts`; `check:site` loads the lesson and fails
  on a console error.
- **Sampling:** `check:words` at three moments can still miss a collision between them.
  Mitigation: `TIMES` can be given more moments for the six §6 machines.
