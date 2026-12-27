# D-06 · Pictures

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-05; E-14; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL |
| May run beside | D-07 and D-08; all three write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | not measured: no harvest yet |
| Second reader | yes: an independent reader for a sample of 300 pictures that passed; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, human remains, the dead or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3.
- `docs/engineering/03-information-architecture.md`, section 2.0; `docs/engineering/05-editorial-frames.md`, “Pictures” under section 2, and section 6; `docs/engineering/decisions.md`, D10.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest sources with pictures: the holders of D-05; `wikimedia-commons`; `nasa`.
- Record class: `media`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/media/test-00.jsonl`. `content/reviews/media.json` exists and is empty.
- Examples: `{"path":"<path of the manifest line>","label":"A map of the Nile above Wadi Halfa, 1885","credit":"<maker>, <year>, Wikimedia Commons"}` for a row of `labels` in `ingest/commons.json`; `["media/met-<number>","<title of the file>","A red clay bowl with a black rim, seen from the side."]` for a row of `ingest/alt.json`.
- Work folder: `$MUSEUM_WORK/media`. No picture goes into git.

## Steps

1. Read `HARVEST-STATUS.md`. If Commons has no line yet, do the holders' pictures; the sets come with D-80.
2. Write `ingest/commons.json`: `v` 1; `sources` ["wikimedia-commons","nasa"]; `group_a_sets` []; `leave_out_sets`: each set of sound, video or stamps, and each set on the war since 2023, on Darfur since 2003, on camps, hunger or the wounded; `not_the_country` ["french sudan"]; `depicts` and `labels` empty but for the maps of step 5.
3. Add the steps `media` after the objects, plan, import. Before the first file of a source is taken, compare `lic` and `terms` of its row in `schema/sources.json` with its manifest line, as D-01 says.
4. Look at every picture that waits, as “The look at a picture” says: `node docs/work-orders/waiting.mjs` prints each with its reason; `node .engine/tools/media/look.ts` of E-14 makes the copies of the Commons queue. **Whatever the rule lets pass,** a reader also looks at every wall painting of a church, every icon, every picture of a tomb or a burial, and every picture from 1900 or later with people in it: these are the first rows of the second reader's table.
5. **The wall paintings of Faras and Old Dongola** are shown only when two readers find no prophet in them. A figure of Christ, of Mary with the child, of a prophet or of an unnamed haloed man is refused. A bishop, a king or a queen with the name written beside the figure may pass. Where a reader is in doubt, the picture is withheld and the record keeps its text.
6. Each map that draws a border gets a row in `labels` of `ingest/commons.json` with its maker and year and the words “Its borders are those of its maker and its year.” A map without a maker or a year is refused at its look.
7. Write the alt text of each picture that is the first of a record of importance 1 or 2 into `ingest/alt.json` (never into `data/`): what is seen, 20 to 160 signs, without a judgment.
8. **What the museum promises.** In `site/promises.json` `"media": false` becomes `"media": ["picture"]`, and `about` loses the words “and no media yet”, in the same pull request that brings the first pictures. With `false` nobody would ask whether a picture is there.
9. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`. In `schema/picture-links.json` take away each entry under `none` whose record has a picture now.
10. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name and reason, for the founder. If there is none, the file says so with the day. It names no person.
11. Second reader: 300 pictures that passed (all of them when there are fewer). Repair, and run step 9 again. No flag of `schema/flags.lock.json` is removed.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A picture that waits is not shown. Nobody shortens the wait by changing the words of a record.
- No upload. The founder starts the media workflow.
- No picture of a person stands for a people. Photographs of peoples of the south and of the Nuba Mountains by travellers of the colonial time are refused when they show people undressed, measured, held or not named with their consent; the look says which.
- No picture of the dead of Omdurman, of the opened tomb of the Mahdi, or of anybody in chains.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template that no list of the engine knows.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md`; 0 rows of `ingest/alt.json` without their three parts; 0 first pictures of importance 1 and 2 without a row |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-06-reader.md` | 300 rows or all pictures that passed; 0 open |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
