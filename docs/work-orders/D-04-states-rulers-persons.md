# D-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-03; E-03; the engine command `museum private:check` (an engine pull request that was not merged on 26 December 2026); the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL, with the manifest lines of `index/` |
| May run beside | D-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: no harvest yet. Estimated 3,000 to 12,000 records, with `max_records` 80000 of `contracts/wikidata.md` |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a queen to a pyramid, a son, a siege or a letter.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6: which events and persons stand under a frame or have no record.
- The engine's `docs/engineering/06-registry.md`: the ids that this museum must have.
- “Run an import”, “Records by hand” and “Names in these orders” of this folder's README.

## Inputs

- Manifest source `wikidata`; the compact file and the six lists of `index/must-not-miss/`. Count them on the day.
- Schema files to write: `schema/rulers.json` (the slice's rows stay), `schema/states.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/first-rank.json`; `schema/living.json` stays (`born_from` 1916).
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Examples: `state/makuria` in `data/state/selected-first-00.jsonl`; `person/georgios-i` in `data/person/selected-first-00.jsonl`; `event/siege-of-dongola` in `data/event/selected-first-00.jsonl`.
- The slice has no example of the class `group`: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- Not to be touched: records with `own: "im"`, and the slice's 46 records.

## Steps

1. Read `HARVEST-STATUS.md`, then `node .engine/bin/museum.ts private:check`. An import without the lists stops.
2. **The table of names.** Write `docs/work-orders/names.md`: a table with the columns title, Q number, record. One row for each name between “ ” that stands after “must have a page” in D-10 to D-24, and for the two names of each row of the table in D-60, step 5. The title is that of the article of the English Wikipedia; the Q number is read from the item in the harvest whose English sitelink has that title. The last column holds the id of the record, or the reason why there is none. `proof.py names` reads this table.
3. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label of `out` is the label of the item, letter by letter, or the run stops.
   - `line`, in this order: `state/kerma` (the item of the kingdom, or Q1739282 “Kerma culture”), `state/kush` Q241790, `state/nobadia` Q568523, `state/makuria` Q829356, `state/alwa` Q449639, `state/funj-sultanate` Q1475713, `state/mahdist-state` Q3125368, `state/anglo-egyptian-sudan` Q541455, and the Republic, Q1049.
   - `dynasties`: the Twenty-fifth Dynasty Q737648.
   - `eras`: the A-Group Q277797, “C-Group culture”, “Ballana culture”.
   - `others`, with the tie: `state/darfur-sultanate` Q1474791 (Darfur), “Taqali” Q1111926, “Shilluk Kingdom” Q3482103, “Tunjur kingdom”, “Kingdom of al-Abwab”, “Dar Masalit”, “Lado Enclave”, the New Kingdom of Egypt Q180568 (it ruled Nubia), “Turco-Egyptian Sudan” Q2464621, “Kingdom of Aksum” (its king led a campaign to the Nile).
   The ids of the registry are fixed, letter by letter: `state/kerma`, `state/kush`, `state/nobadia`, `state/makuria`, `state/alwa`, `state/funj-sultanate`, `state/darfur-sultanate`, `state/mahdist-state`, `state/anglo-egyptian-sudan`. Also needed, with the home that the registry gives: `state/roman-empire` Q2277, `state/abbasid-caliphate` Q12536, `state/mamluk-sultanate`, `state/ottoman-empire` Q12560, `state/muhammad-ali-dynasty` Q142913.
4. **The flag `contested`** for persons, events and all others comes from `contested` of `ingest/wikidata.json` (it comes with E-03), rows `["Q…","label as it stands in the data","reason"]`. `schema/caution.json` flags nobody. A flagged record has no page until its frame is written and read. The rule: every event that a row of section 2 of the frames names. At least these, each with its row as the reason; the Q number is read from the harvest:
   - “First Sudanese Civil War”, “Second Sudanese Civil War”, “War in Darfur”, “Sudanese civil war (2023–present)”, “El Fasher massacre”, “Khartoum massacre”.
   - “October 1964 Revolution”, “1985 Sudanese coup d'état”, “1989 Sudanese coup d'état”, “2019 Sudanese coup d'état”, “2021 Sudanese coup d'état”, “Sudanese revolution”.
   - “Mahdist War” Q31944, “Siege of Khartoum”, “Battle of Omdurman” Q1137302, “Slavery in Sudan” Q954778, “2011 South Sudanese independence referendum”.
   A person who only took part in such an event is not flagged: the frame stands on the event.
5. **Persons who have no record,** by section 3 of the frames: a member or leader known only as such of an organisation that the hard block covers, the chief thinker of the movement of 1989, and the leader of a listed organisation who lived in Khartoum in the 1990s. The importer's rule and the private lists do this. If one comes through, write a row into `leave_out` by Q number alone, with the reason “section 3 of the frames”; the report says a number.
6. `schema/first-rank.json`: `person`, `event` and `monument` get the slug of every person, event and monument of the table of step 2 whose item has 25 sitelinks or more. For each write the entry under `none` of `schema/picture-links.json` (`about`, `not` [], `lead` [], `add` [], `none`) with `why` “No picture is imported yet; order D-06 brings the pictures.”
7. Write `ingest/wikidata.json`: `v` 1; `max_records` 80000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` and `leave_out` empty at first; `contested` with the rows of step 4. Add the step `wikidata` after `im`. Plan, read, import.
8. **A ruler of Darfur or Taqali after 1821** gets the edge `in_period` to `period/sultanates` in `rels` of `schema/record-fixes.json`, with its source: the ring by the year alone would be wrong for them.
9. **A person of South Sudan** is told to 9 July 2011. An office that begins after that day is dropped by a row in `leftOut` of `schema/record-fixes.json`.
10. Read `ingest/reports/joins.md` whole. Write `docs/work-orders/proof/D-04-must-not-miss.md`: each state, person, event and work of the lists with its record, or the reason why it has none. The sample of the second reader goes into `docs/work-orders/proof/D-04-reader.md`.
11. Second reader, then repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The kings of Kush have the names of the inscriptions; the Greek and the Egyptian forms are further names. No label calls them “black pharaohs”.
- A year of a king of Kush is “about”, with its source; two chronologies stand side by side in the note of the date.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has a record and no text until its frame's order writes it.
- The label of an event uses the museum's words of section 2 of the frames. A word that a row leaves to others never stands in a label: the protests are not called a revolution, and the changes of government are not called coups.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is a party or a movement that the hard block covers: write the number of the entry, not its name;
- one of the ids of the registry would go to another item.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/names.md 100` | 0 open: each title has its Q number and last its record or the reason |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-04-must-not-miss.md` | one row for each entry of the lists; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-04-reader.md 200` | 200 rows, 0 open |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag |
| `for s in kerma kush nobadia makuria alwa funj-sultanate darfur-sultanate mahdist-state anglo-egyptian-sudan; do if ! grep -q '"id":"state/'$s'"' data/state/*.jsonl; then echo $s; fi; done` | prints nothing |
| `node .engine/bin/museum.ts private:check` | 0 |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard and the odd-facts pass dropped, as numbers; the one number of the private lists.
