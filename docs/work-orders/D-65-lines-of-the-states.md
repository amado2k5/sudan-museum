# D-65 · The lines of the 18 states

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-05; D-09; the engine command `museum unit-lines` and the key `record` in `units` of `schema/admin.json` (the engine pull request “points of the slices”, not merged on 26 December 2026) |
| May run beside | every other order of group B; no other order of this group writes `ingest/unit-lines.json` |
| Model | Opus; the reader Sonnet |
| Size | 18 states by 14 rings: 252 entries, counted from `units` of `schema/admin.json` as D-02 fills it and `chapters` of `schema/periods.json`. How many are lines and how many say “none” is what the command of step 2 prints |
| Second reader | yes: every line against its source, and every line that touches a row of the frames against that row |

## Goal

A visitor who opens the page of a state sees at each of the fourteen rings one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet. No ring of a state is silent, and nothing is said that no record carries.

## Read

- The engine's contract of `ingest/unit-lines.json`, as that pull request brings it, and the check `places-complete` in `tools/check/launch.ts`: it asks each state for a line for every ring, and without these lines `check:launch` never passes.
- `docs/engineering/05-editorial-frames.md`, section 2; “A text and its citations” and “Run an import” of this folder's README.

## Inputs

- The records of `data/` after D-09; the accounts that are written already; `schema/admin.json` (the keys of the states stand in D-02, step 2); `schema/periods.json`.
- **The file that this order writes,** `ingest/unit-lines.json`: `{"v":1,"lines":{"<state>":{"<id of the ring>":{"line":"…","src":"source/…","at":"<the place in the source>"}}}}`; a ring of which the museum holds nothing has `{"none":true}`. Also `docs/work-orders/proof/D-65-reader.md`, and the records that the import changes.
- **Two finished lines,** from the texts and records of the slice; both belong to the state `northern`:

   ```json
   {"v":1,"lines":{"northern":{
     "period/christian-kingdoms":{"line":"Old Dongola was the seat of the kings of Makuria until the fourteenth century.","src":"source/wikipedia-en","at":"the article Old Dongola, revision 1391552323"},
     "period/sultanates":{"line":"People in Old Dongola prayed in the old hall of the kings, which had been a mosque since 1317.","src":"source/wikipedia-en","at":"the article Throne Hall of Dongola, revision 1382961796"}
   }}}
   ```

- Record class: `place`, the 18 records of the states; the lines come to them by the import, never by hand.

## Steps

1. Branch `wo/D-65-lines-of-the-states` from `main`. Look that `node .engine/bin/museum.ts --help` names `unit-lines`. If it does not, this order waits. Look also that each of the 18 records has `x.unit` with its key: without it `check:launch` says “has no record” of that state. If one lacks it, its row of `units` lacks `record`: repair it as D-02 says.
2. `node .engine/bin/museum.ts unit-lines` prints, for each state and each ring, the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each state and ring that has a record.** One sentence, at most 200 signs, that says what stood, happened, was made or was found **in this state in this ring**. Take the record with the lowest number of importance; of two, the one with more sources in `src`; of two again, the first by the alphabet. The sentence rests on one place in one source, which was opened: `src` is the id of the source, `at` the item, the page or the article with its revision.
4. A record under a frame gives no line while another record is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed that page; until then the entry is missing, and the pull request names it.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. The page then says “This museum holds nothing for this age here yet.” Write that entry nowhere by hand, and never where a record exists.
6. The second reader opens the source of every line, one row each in `docs/work-orders/proof/D-65-reader.md`: state, ring, line, source with its place, and last the answer. Repair.
7. Run the import as the contract says, `flags:lock`, check, build. Open the pages of six states, one or more in each direction: fourteen rings, each with its line or that sentence.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The sentence tells the state and the ring, and not the museum: no “best known”, no “important”, no “only”.
- A state with many records gets one line for a ring, as a state with one record does.
- A year stands in a line only when the source gives it. No line says that a state was empty, poor or without history where the museum holds nothing.
- The states are of today. A line on an old ring says “in this state” only through the place, and never that the state existed then.
- For Darfur since 2003, South Kordofan, Blue Nile and Khartoum since 2023 the words of the rows of the frames are used to the letter.
- Abyei and the places of today's South Sudan belong to no state of the list and get no line.
- Lines are written once more when records come: D-71 and D-80 run the command again.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a state and a ring is contested and has no frame;
- the command counts a record to a state that the record's own source does not name: it is a repair of the record, and not of the line.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no state and ring that has a record and no line |
| `python3 -I docs/work-orders/proof.py lines` | “18 states by 14 rings”, 0 faults: each line has at most 200 signs, a source that the museum has, and its place; the lines and the “none” are 252 together |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-65-reader.md 1` | one row for each line, 0 open |
| `node .engine/bin/museum.ts check:launch --list` piped to `grep -c -e 'has no line for' -e 'has no record'` | 0 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the 18 states by the fourteen rings, with “line” or “none” in each field.
