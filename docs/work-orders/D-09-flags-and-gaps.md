# D-09 · Flags, gaps, and the sharing out of the accounts

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-03; D-04; D-05; D-06; D-07; D-08; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL |
| May run beside | nothing: it reads every record |
| Model | Sonnet; the second reader Opus |
| Size | every record of `data/`, counted with `cat data/*/*.jsonl` piped to `wc -l`. The slice has 46 records in twelve classes; estimated 5,000 to 18,000 after D-08 |
| Second reader | yes: every record that is flagged never shown, human remains, modern dead or contested, and a sample of 200 that were not flagged |

## Goal

Every record carries the flags that protect it, before anybody writes about it. The museum knows what it lacks, and each later order knows exactly which records are its own to tell.

## Read

- The engine's `docs/engineering/03-data-and-ingest.md`, sections 6 and 7; `docs/engineering/08-editorial-method.md`, sections 6, 7 and 11.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6.
- “The look at a picture” and “How the accounts are shared out” of this folder's README.

## Inputs

- `data/`, `ingest/reports/`, `schema/flags.lock.json`, `contested` of `ingest/places.json` and `ingest/wikidata.json`, `schema/living.json`, and the six lists of `index/must-not-miss/`.
- Files to write: `docs/work-orders/accounts.md`, `ingest/reports/missing.json`, `docs/work-orders/missing.md`.
- Example of a record under a frame: `event/baqt-and-church-of-old-dongola` in `data/event/selected-first-00.jsonl`, with its frame in `schema/perspectives.json`.

## Steps

1. Read `HARVEST-STATUS.md`. Run the whole import once more with every step, and `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
2. List every flag with its number, and every flagged record by class. The second reader reads each of these records against its sources.
3. For each of the 17 rows of the frames, section 2, find the records that it covers, and look that each has `contested` or its frame. What is missing goes into `contested` of `ingest/places.json` (a place) or of `ingest/wikidata.json` (all others), or as `"flags":["contested"]` into the list of a record by hand; then the import runs again. `schema/caution.json` is not touched.
4. Read 200 records that have no flag, chosen as every n-th over all classes, and look for a prophet, a Companion, remains, the modern dead, a tie to an organisation of the hard block, a fact of South Sudan after 9 July 2011, and a living private person. Such a finding is told to the lead outside the repository, and the pull request gives a number.
5. Every picture that waits gets its look, and the import and the packing run again.
6. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: one table with the columns record (the id between backticks), label, class, ring, direction, importance, order. The order is the last column, and nothing else stands in it. One order for each record. A record of two rings goes to the ring of its beginning.
7. Write `docs/work-orders/missing.md` from `ingest/reports/missing.json`: for each class, how many records have no date, place, picture, licence or second source; for each ring and each direction, how many records there are; which places, states, buildings, events and works of `index/must-not-miss/` have no record, and why. Persons without a record are one number, without a name, a label or a reason. Send it to `ground-work` as one request.
8. Second reader, repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No order removes a flag of `schema/flags.lock.json`. The flag `contested` stays also when the page is written and read.
- The reports name no private person and no id of a private list.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- a ring or a direction has fewer than 20 record pages (`floors.chapter_pages`): name the class that is missing and the source that could fill it. The rings `before-kerma`, `after-the-new-kingdom` and `after-meroe` are the likely ones.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-09-reader.md 200` | one row for each flagged record and for 200 others, by id; 0 open |
| `python3 -I docs/work-orders/proof.py accounts all` | no record twice, no order that this folder lacks, the number for each order; the records of importance 1 without a row are rings, directions, sources and records under a frame |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by ring and direction; the table of accounts by order: it is the size of each order of group B.
