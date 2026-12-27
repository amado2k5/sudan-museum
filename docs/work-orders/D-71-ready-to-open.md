# D-71 · Ready to open

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-70, which needs all of group B: D-10 to D-19d fill the floors of the rings; these, D-20 to D-24, D-30a to D-31, D-53 and D-50a to D-55 the accounts and the read pages; D-40 to D-40c the stories; D-61 the guides, the people and the typed queries; D-65 the lines of the states |
| May run beside | nothing |
| Model | Sonnet; the reader Opus |
| Size | 8 journeys, 5 workflows, one list of launch checks |
| Second reader | yes: a fresh reader who has seen nothing of this folder walks the eight journeys of `02-journeys.md` and reports where it got lost |

## Goal

The founder gets one message with everything that is needed to open the museum: what is ready, what to start in which order, with which fields, and what to look at afterwards.

## Read

- The engine's `docs/runbook.md`, from “Before anything” to “Roll back”; `docs/engineering/02-journeys.md`, section 2: eight journeys.
- `docs/engineering/06-registry.md` of the engine: the head of the page and the registry.

## Inputs

- `museum.json` with its floors; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/QUESTIONS.md`; `.github/workflows/` of the museum.
- The clean-up script of islam.museum, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: read on GitHub, never edited.
- **Example** of the table of the fields: the engine's `docs/runbook.md`, “The fields of each workflow”.
- Record classes: all, counted. Files that this order writes: `museum.json`, `docs/work-orders/launch.md`.

## Steps

1. Branch `wo/D-71-ready-to-open` from `main`. **The floors only rise.** For each of these seven numbers of `floors` in `museum.json` take 80% of the real count, and write it when it is above the number of today: `min_nodes` (the proposal of D-62, compared with a new `graph:plan`), `min_pages`, `chapter_pages` (the pages of the **thinnest** ring, as `derived/coverage.json` counts them), `stories`, `guides`, `start_people`, `typed_queries`. Else the number of today stays. The others stay. **Nobody lowers a floor:** a count below the floor of today is the first case of “Stop and ask”.
2. **`max_writes` is a ceiling and no floor:** above it a deploy stops. Take the number of files of the build, `find dist -type f -not -path 'dist/_meta/*' | wc -l`, and set `max_writes` to it, rounded up to the next thousand. The pictures and the tiles have their own runs, whose number the founder reads from the plan. Compare the sum of all (the pages twice, for UAT and production) with “R2 writes are shared” of the runbook.
3. `node .engine/bin/museum.ts unit-lines` once more: where a state has a record of a ring now and its entry still says `{"none":true}`, write the line as D-65 says.
4. `node .engine/bin/museum.ts check:launch`. Repair each finding, or name the order that owes it and stop:

   | Check | Asks for | Written by |
   |---|---|---|
   | `coverage` | words, citations and record pages of each ring; accounts of the records of importance 1 and 2 | D-10 to D-19d; every order that `docs/work-orders/accounts.md` names |
   | `places-complete` | the 18 states: page, name in a script of the country, position, a line for each of the fourteen rings | D-02, D-65 |
   | `ready` | stories; guides, people to start with, typed queries; packs; nodes of the graph; the card of the first page | D-40 to D-40c; D-61; D-06; D-62; D-63 |
   | `second-reader` | the line of each framed page and each card | D-30a to D-30d, D-50a to D-55, D-53 |
   | `registry` | the nineteen shared subjects, each with its `own` | D-04, D-07, D-31, by the table of “The shared subjects” |
   | `verified`, `own-voice` | no open note of a writer, no word of judgment | the order of the text |
   | the flags and the protected folder | the lock of the flags; the entry of this museum | D-09; the lead |

5. The fresh reader walks the eight journeys on the built site, one by one, as the person that each describes, and writes where it was lost, what it did not understand and what it missed. Repair, and let the reader walk the failed ones again.
6. Look that the folder `sudan` is on the protected list (`SEPARATE`) of islam.museum's clean-up script: `gh api repos/amado2k5/islam-museum/contents/scripts/r2-cleanup.mjs -H 'Accept: application/vnd.github.raw' | grep -n sudan`. If it is not there, write the line for the founder; do not edit.
7. Write `docs/work-orders/launch.md`: the steps of the runbook with their order for this museum; the table of “The fields of each workflow” with every field that is known, and **“the founder reads it from the plan-only run”** where the runbook asks for one, because plan-only runs are the founder's too; the pictures to delete; the estimate of writes against the budget that the museums share; the secrets **by name only**.
8. The open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered.
9. Write the message to the founder as the first part of `docs/work-orders/launch.md`, under “To the founder”, at most 300 words, and copy it into the pull request. The session that leads this folder hands the message on. Start nothing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started.
- No secret is asked for, read, printed or written down.
- The pages of D-52 were last read against their sources on a day: that day stands in the message.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a count is below its floor, for example a ring with fewer than 20 record pages: write the floor, the count, the ring or the class, and the source that could fill it. The founder decides;
- `check:launch` fails for a reason that no order owns;
- the sum of all writes does not fit into what is left of the month's free million, less the fifth that the runbook keeps for repairs.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-71-journeys.md 8` | eight journeys: who, the way that was walked, where the reader was lost, and last what was repaired; 0 open |
| `grep -c 'the founder reads it from the plan-only run' docs/work-orders/launch.md` | 3 or more: `max_writes` of the runs for UAT, production and media |
| `find dist -type f -not -path 'dist/_meta/*'` piped to `wc -l`, and `grep max_writes museum.json` | the second is the first, rounded up to the next thousand |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder, as it was sent.
