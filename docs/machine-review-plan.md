# Machine Review Plan: the 86 workbench machines

Status: draft, revised after Goldfish review rounds 1 and 2 (`docs/goldfish_review_report_round1.md`,
`docs/goldfish_review_report_round2.md`).
Scope: the drawing code of 21 machines (17 to name in §5, 4 to re-lay in §6), one change to the
word check, one new accessibility runner, and the previews of the changed machines.

## 1. Goals and non-goals

Each lesson teaches one systems idea through one simulated machine. A reader should be able to
look at the machine, name its parts, and see the idea happen.

### Goals

1. The 17 machines in §5 carry the words listed there, each on or directly in front of its part.
2. The 4 machines in §6 no longer have a word hidden or crowded by a standing part, judged as §6
   says per machine.
3. No changed lesson gains a check failure: `check:site`, `check:words`, `text-size`, and axe
   (WCAG 2.2 A/AA, which the project requires of every page).

### The word list

§5 is the authoritative list of words to add. Each row names the legend key (`plate.keys` in the
lesson's `page.ts`) it comes from. A legend part gets no new word when:

- it is already identified by letters or numbers drawn on it (pubsub's stations A–E, ratelimit's
  lanes A–C, hashring's bins A–F, loadbalancing's counter numbers 1–5, counter's branch letters);
- it is a moving token, not a part (eventloop's pucks, tiles, blocks and discs; cars, parcels,
  tickets);
- it is ground, not a part (connpool's roads, lay-bys, lots and kerb);
- it is a group of six or more identical instances with no shared base (broadcast's 25 relay
  stations).

Each word is the concept the legend gives after its colon ("Card rack: the cache" → CACHE), in
the singular when it labels one instance and in the plural when it labels a group on its shared
base.

### Non-goals

- New kit parts, and moving machines onto shared parts (§4).
- Auditing the other 69 machines against this word rule; that is the next plan's work.
- Lesson text, simulations, experiments, and `neuron` (its words live in `board.ts`; no open issue).
- stacks and decisions: their remaining covers are accepted (§8).

## 2. Where the machines stand

Counted on the build of commit `ebc0d39` with a one-off script over each built page: the `<text>`
elements inside the figure's SVG whose content has two or more letters and is not only a unit
(`ms`, `s`, `/s`, `%`). The script is not kept; §5 does not depend on the counts beyond choosing
the machines.

- 14 machines draw no word by that rule: async, concurrency, connpool, counter, featureflags,
  hashring, loadbalancing, pagination, parallelism, probes, pubsub, ratelimit, retrystorm,
  rolling. breaker (TRUNK), cache (1 MIN) and eventloop (only the unit ms) draw at most one.
  These 17 are §5. broadcast draws MSGS / VALUE and MAX on its gauges and is left as it is.
- `check:words` on all 86 lessons reports no overlapping pair. It lists partly covered words; the
  ones a reader notices are in §6. ringbuffer's and deadlines' are tokens passing for a moment and
  are left as they are.
- The last review confirmed that every experiment's answer matches the result computed at build.

## 3. Constraints every change follows

- **Size:** a new word uses the size of the captions already on that machine, through
  `k.textSize(P, px, { width: WIDTH, face, along })` with the face and direction it is drawn on.
  eventloop is in the 11 px set of `tools/text-size.cjs` and uses `px = 11.2`; the others use the
  machine's existing caption size (9 px floor at the least).
- **Placement:** on a fixed part, or on the fixed holder or rail of a part the live code moves or
  inserts. The order is the one `src/lessons/README.md` gives under "When words don't fit": the
  part's own face; the plate directly in front of it or its top; a shorter word; two lines; a
  wider part. The choice is made on the longer of the English and Spanish words, and both
  languages use the same spot. Round parts take the word on their base or on the plate in front.
- **Spanish:** neutral Latin American Spanish, following `workbench/I18N.md`, through `t(en, es)`.
- **Figure description:** the `label:` of `buildFigure` names each new word once, in capitals in
  parentheses after the part's name, in both languages: "the card rack (CACHE)", "el estante de
  fichas (CACHÉ)".
- **Live code:** no `data-*` name a `live.ts` reads is renamed, removed, or moved out of its group.
- **Commits:** one commit per machine and one for Phase 0; author the repo owner (`dbritto-dev`),
  committer `Claude <noreply@anthropic.com>`, pushed to `main`. This is
  the owner's instruction for this work; it is not written in the repo. Rollback is `git revert`
  of that commit.
- **Security:** no runtime change; the only new dependency is `axe-core`, a dev dependency.

## 4. Alternatives considered

| Option | Decision | Why |
| --- | --- | --- |
| Seven new parts (`belt`, `tray`, `screen`, `hopper`, `ledger`, `cable`, `shutter`) | Rejected | Grouped by helper name; the shapes differ; `cable` is `k.wireSvg`; `shutter` cannot express breaker's lift and repeats `show()`; `tray`/`hopper` overlap `bin`, `belt` overlaps `lane`/`track` (round 1). |
| One inset-slab primitive (211 uses in 73 files) | Deferred | Code tidy-up a reader does not see. |
| Letter or number callouts on parts, keyed to the legend | Rejected | Short and language-free, but the reader still has to look things up in the legend, which is the problem this plan addresses. |
| Light a part when its legend key is hovered or focused | Deferred | Helps, but only for a reader who knows to hover; words on the part help everyone, including the still preview images. A good follow-up. |
| Name parts with `labelPlate` | Rejected | It draws rule lines and takes no words (`parts.mjs:36-43`); `plaque` and `sign` carry text. |
| Seeded or recorded timelines for the word check | Deferred | Would make moving covers checkable, but needs a clock hook in every `live.ts`. §6 judges moving covers on screenshots instead. |
| Pixel diffs of screenshots | Rejected | Every change here is meant to be visible; a diff would flag all of them. |
| Widen every crowded machine's plate | Rejected as a default | A wider plate lowers the scale and every word shrinks. Used only for renderpath and swr. |

## 5. Phase 1: words to add

| Machine | Part (legend key) | English | Spanish |
| --- | --- | --- | --- |
| async | Order desk (raised) | CPU | CPU |
| async | Kitchen range (flat) | DEPENDENCY | DEPENDENCIA |
| concurrency | Pans (raised) | TASKS | TAREAS |
| concurrency | Knobs (flat) | TIMERS | TIEMPOS |
| connpool | Hotels (raised: instances) | INSTANCE | INSTANCIA |
| connpool | Cabs at their rank (raised: connections) | POOL | POOL |
| connpool | Booths (raised: connection setup) | SETUP | CONEXIÓN |
| connpool | The terminal (raised: the database) | DATABASE | BASE DE DATOS |
| counter | Counter wheels on the register (raised) | TOTAL | TOTAL |
| featureflags | Stages (raised: app servers) | SERVERS | SERVIDORES |
| featureflags | Console (flat) | CONSOLE | CONSOLA |
| hashring | Turntable (raised: the hash ring) | HASH RING | ANILLO |
| hashring | Drum (raised: modulo) | MODULO | MÓDULO |
| loadbalancing | Counters (raised: servers) | SERVERS | SERVIDORES |
| loadbalancing | Lanes (flat: queues) | QUEUES | COLAS |
| pagination | Folder rail (`folderRail()`, a kit `track`), under the folders the live code inserts (raised) | ROWS | FILAS |
| parallelism | Workbenches (raised: cores) | CORES | NÚCLEOS |
| parallelism | Packing station (flat: the serial part) | SERIAL | SERIAL |
| probes | Inspector's board (raised) | HEALTH | SALUD |
| probes | Warehouse at the end of the supply pipes (flat) | SHARED DB | BD COMPARTIDA |
| pubsub | Press (flat: the publisher) | PUBLISHER | PUBLICADOR |
| pubsub | Hub (flat: the broker) | BROKER | BROKER |
| ratelimit | Coin tube (raised: the bucket) | BUCKET | CUBETA |
| retrystorm | Waiting garden (raised: backoff) | BACKOFF | ESPERA |
| rolling | Feed rail under the six bays (raised) | INSTANCES | INSTANCIAS |
| rolling | Readiness flag's pole base (flat) | READY | LISTO |
| breaker | Operator positions (raised: the thread pool) | THREADS | HILOS |
| breaker | Knife switch's base (flat) | BREAKER | INTERRUPTOR |
| cache | Card rack (raised: the cache) | CACHE | CACHÉ |
| cache | Archive chest (flat: the database) | DATABASE | BASE DE DATOS |
| eventloop | Conveyor (flat: macrotask queue) | MACROTASKS | MACROTAREAS |
| eventloop | Tray at the operator's hand (flat: microtask queue) | MICROTASKS | MICROTAREAS |

A plural word for a group goes on the group's shared base; where there is none (connpool's
hotels, featureflags' stages), on the instance with the lowest world x.

Per machine, one commit:

1. Add the words by §3, in `src/lessons/<slug>/figure.ts` (breaker's switch base is drawn in
   `breaker/figure.ts`, not `blade.ts`, so `blade.ts` is not touched).
2. Update the figure description by §3.
3. `pnpm build && pnpm preview`, then on that lesson: `pnpm check:site <url> <slug>`,
   `pnpm check:words <url> <slug>`, `node tools/text-size.cjs <url> <slug>`, `pnpm check:a11y
   <url> <slug>`.
4. `SITE=<url> pnpm shot <slug> <out.png> [waitMs]` before and after the change, and look at both
   (the tool takes the light scheme; the dark one is seen in the preview images of step 5).
5. `CHROMIUM_PATH=… SITE=<url> pnpm previews <slug>`.

Done for the machine when the words are on screen next to their parts, no check fails, and no
new word is listed by `check:words` as cut.

## 6. Phase 2: crowded machines

| Machine | Problem | Change | Files | Judged by |
| --- | --- | --- | --- | --- |
| kafkalog | Each track's lag board stands on its gantry in front of the track behind, covering its cars | Lay each lag board flat on its gantry's top beam (`face: "top"`), still inside its `data-bookmark` group | `kafkalog/figure.ts` | Three `pnpm shot` frames with `waitMs` 2000, 5000 and 9000: no car number hidden by a lag board. `live.ts` and the legend ("upper board = lag") stay valid. |
| renderpath | Tags, tubes, dials and walker crowd one strip | `RACK.y` −110 → −118 in `renderpath/shapes.ts`; `PLATE.y` −116 → −124 and `PLATE.d` 98 → 106 | `renderpath/shapes.ts`, `renderpath/figure.ts` | No tube label listed as cut by a standing part; `text-size` passes |
| swr | Keys, cards, gauges and counters crowd each column | `COL_W` 40 → 44 (columns +16 in x); `PLATE.w` 306 → 322, growing toward +x | `swr/figure.ts` | Every key ends at least 2 units before its counter; `text-size` passes |
| hedging | Rail bars cross PASS/PASE on the pass's side face | Move the word to a `plaque` on the pass's top: `x` −98, `y` −12, `w` 18, `d` 6, `along: "x"`, at the machine's caption size; clear of the dial and its base ring (y −49.3 to −26.7) and the tray (y 14 to 54) | `hedging/figure.ts` | The word is never crossed in three frames |

Per machine, one commit, with steps 2 to 5 of Phase 1. If a change fails its check, that machine
stops and is reported; the plan is revised before anything else is tried there.

## 7. Phase 0: check tooling (first)

Files:
- Create `tools/axe-check.cjs`: axe-core injected with Playwright `addScriptTag`; rule tags
  `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`; each given lesson in English and
  Spanish, light and dark (emulated `prefers-color-scheme`), at 1100 and 390 px; prints each
  violation; exits 1 on any. Add `axe-core` (pinned, 4.10.x) to `devDependencies`, the script
  `check:a11y` to `package.json`, and the lockfile change.
- Modify `tools/text-overlap.cjs`: an optional `TIMES` (seconds after the figure is scrolled into
  view, default `1.5`, one page load per moment); each "cut" line says whether the covering shape
  sits in a moved group (`moving`) or not (`standing`). The exit rule does not change: it fails
  on overlapping pairs only, so `main` stays green.

Check: run both on the 21 lessons in scope before Phase 1; record the output in the commit
message (it is short: the axe run on these lessons reported no violation at `ebc0d39`).

## 8. Risks and accepted covers

- **Scale:** renderpath's and swr's larger plates lower their scale; Phase 2 reruns `text-size`.
- **Crowding from new words:** the README's fallback order applies; a word that fits nowhere stops
  that machine.
- **"standing" is a guess:** the tool calls a shape moving when its group has a transform; some
  standing parts are placed that way. The tag is a reading aid, not a gate.
- **Accepted:** stacks — the undo and redo posts are thin lines crossing two DOCUMENT letters that
  stay readable; moving them changes the figure's scale and the caret in `live.ts`. decisions —
  the gate arm, when lowered, crosses PARSER's first letter; moving the pivot moves the slip's
  stop (`live.ts:238`).

## 9. As built

Phases 0–2 are done (commits `2fa2d58` to `369862b`). Where the build differs from §5 and §6:

- **Words dropped:** connpool's SETUP (a booth is 6 units wide); the legend still names it. connpool's
  POOL (in front of the first rank) and rolling's READY (on the first bay's socket) were added later.
- **Words changed:** concurrency TIMERS / TEMPORIZADORES (the legend's Spanish); hashring
  ANILLO DE HASH; probes SHARED WAREHOUSE / ALMACÉN COMPARTIDO on the warehouse roof, the legend's
  own word; featureflags SERVER, parallelism CORE and connpool INSTANCE are singular, on the first
  instance only.
- **Placements:** pubsub's PUBLISHER is on the press crown (in front of the press, the hub hid
  it); pagination's ROWS is in front of the rail's old end (the carriage parks at the new end);
  rolling's INSTANCE is on the plate in front of the feed rail; probes' HEALTH is beside the first
  inspector (the kiosk hid the spot in front of the board).
- **kafkalog:** both boards now lie flat on the gantry's top (offset in front, lag behind), so
  neither hides a car on the track behind; legend and texts updated (`ac82cea`).
- **swr:** keys start 0.6 further left and counters sit 0.5 further right, about two units apart
  (`9b5cac4`).
- **stacks:** the undo and redo posts stand at the plates' sides and no longer cross the DOCUMENT
  letters (`f122c1d`). decisions' gate now runs right of the arm's pivot, so the lowered arm no longer crosses PARSER.
