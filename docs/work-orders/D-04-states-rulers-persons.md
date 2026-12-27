# D-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-03; E-03; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL, with the manifest lines of `index/` |
| May run beside | D-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: no harvest yet. Estimated 3,000 to 12,000 records, with `max_records` 80000 of `contracts/wikidata.md` |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a queen to a pyramid, a son, a siege or a letter.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6: which subjects stand under a frame.
- The engine's `docs/engineering/06-registry.md`: the ids that this museum must have.
- “Run an import”, “Records by hand” and “Names in these orders” of this folder's README.

## Inputs

- Manifest source `wikidata`; the compact file and the six lists of `index/must-not-miss/`. Count them on the day.
- Schema files to write: `schema/rulers.json` (the slice's rows stay), `schema/states.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/first-rank.json`, `schema/own-voice.json` (step 2), `schema/record-fixes.json`; `schema/living.json` stays (`born_from` 1916).
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Examples: `state/makuria` in `data/state/selected-first-00.jsonl`; `person/georgios-i` in `data/person/selected-first-00.jsonl`; `event/siege-of-dongola` in `data/event/selected-first-00.jsonl`.
- The slice has no example of the class `group`: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- Not to be touched: records with `own: "im"`, and the slice's 46 records.

## Steps

1. Read `HARVEST-STATUS.md`, then `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. **The settled names, before anything else.** Write `schema/own-voice.json`, so that no import and no text stops at an official name (“Settled names that hold a refused word”). Sorted by name:

   ```json
   {
    "names": [
     { "name": "Sudan People's Liberation Army", "why": "the official name of the army that signed the agreement of 2005 with its movement" },
     { "name": "Sudan People's Liberation Movement", "why": "the official name of the movement that signed the agreement of 2005 and became the government of South Sudan" },
     { "name": "Sudan People's Liberation Movement/Army", "why": "the name of the two together, as the agreement of 2005 and the court at The Hague print it" }
    ]
   }
   ```

   Another official name of a state body that holds such a word gets its row when a record of the import needs it. An armed group that the frames do not name gets none.
3. **The labels of events that need a refused word** get plain words: a row in `labels` of `schema/record-fixes.json`, `["<Q number>", "<label of the source>", "<label of the record>", "<reason>"]`. The Q number and the label of the source are read from the harvest on the day; a row that finds nothing stops the import. These are known from the articles about this land:

   | Label of the source, as expected | Label of the record |
   |---|---|
   | “October 1964 Revolution” | Protests in Khartoum, October 1964 |
   | “1985 Sudanese coup d'état” | The army takes power in Khartoum, April 1985 |
   | “1989 Sudanese coup d'état” | Army officers take power in Khartoum, 30 June 1989 |
   | “Sudanese revolution” | The protests of 2018 and 2019 |
   | “2019 Sudanese coup d'état” | The army removes Omar al-Bashir, April 2019 |
   | “2021 Sudanese coup d'état” | The takeover of October 2021 |
   | “Khartoum massacre” | The killing at the sit-in in Khartoum, 3 June 2019 |
   | a label with “conquest of Sudan”, 1820 to 1824 | The army of Muhammad ʿAli takes Sennar and Kordofan, 1820 to 1824 |
   | a label with “conquest of Sudan”, 1896 to 1899 | British and Egyptian troops take the Mahdist state, 1896 to 1899 |

   After the import `node .engine/tools/check/own-voice.ts` writes `reports/own-voice-labels.md`. Every label that is still in it gets its row by the same form: who did what, where, when. The label of an event is never a side's name for it: that name stands inside this side's account on the page.
4. **The table of names.** Write `docs/work-orders/names.md`: a table with the columns title, Q number, record. One row for each name between “ ” that stands after “must have a page” in D-10 to D-24, and for the two names of each row of the table in D-60, step 5. The title is that of the article of the English Wikipedia; the Q number is read from the item in the harvest whose English sitelink has that title. **Only a name that has a record gets a row,** and the last column holds its id. All others are one number under the table, without a title, a label or a reason. `proof.py names` reads this table.
5. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label of `out` is the label of the item, letter by letter, or the run stops.
   Every row, with its fixed id. Where a title stands in place of a Q number, the number is read from the item in the harvest whose English sitelink has that title.

   | List | Record | Item | Label | Tie, for `others` |
   |---|---|---|---|---|
   | `line` 1 | `state/kerma` | Q1739282 | Kerma | – |
   | `line` 2 | `state/kush` | Q241790 | Kush | – |
   | `line` 3 | `state/nobadia` | Q568523 | Nobadia | – |
   | `line` 4 | `state/makuria` | Q829356 | Makuria | – |
   | `line` 5 | `state/alwa` | Q449639 | Alwa | – |
   | `line` 6 | `state/funj-sultanate` | Q1475713 | Funj Sultanate | – |
   | `line` 7 | `state/mahdist-state` | Q3125368 | Mahdist State | – |
   | `line` 8 | `state/anglo-egyptian-sudan` | Q541455 | Anglo-Egyptian Sudan | – |
   | `line` 9 | `state/republic-of-the-sudan` | Q1049 | The Republic of the Sudan | – |
   | `dynasties` | `state/twenty-fifth-dynasty` | Q737648 | Twenty-fifth Dynasty of Egypt | – |
   | `eras` | `state/a-group` | Q277797 | A-Group | – |
   | `eras` | `state/c-group` | the item of the article “C-Group culture” | C-Group | – |
   | `eras` | `state/ballana-culture` | the item of the article “Ballana culture” | Ballana culture | – |
   | `others` | `state/darfur-sultanate` | Q1474791 | Darfur Sultanate | it ruled Darfur |
   | `others` | `state/taqali` | the item of the article “Taqali” | Taqali | it ruled in the Nuba Mountains |
   | `others` | `state/shilluk-kingdom` | the item of the article “Shilluk Kingdom” | Shilluk Kingdom | its seat was Kodok |
   | `others` | `state/tunjur-kingdom` | the item of the article “Tunjur kingdom” | Tunjur kingdom | it ruled in Darfur before the Keira |
   | `others` | `state/al-abwab` | Q424856 | al-Abwab | it lay between Makuria and Alwa |
   | `others` | `state/dar-masalit` | the item of the article “Dar Masalit” | Dar Masalit | it lay in the west of Darfur |
   | `others` | `state/lado-enclave` | Q371883 | Lado Enclave | it lay on the White Nile, in the south |
   | `others` | `state/new-kingdom-of-egypt` | Q180568 | New Kingdom of Egypt | it ruled Nubia |
   | `others` | `state/turkish-and-egyptian-rule` | Q2464621 | Turkish and Egyptian rule | it ruled from Khartoum |
   | `others` | `state/kingdom-of-aksum` | the item of the article “Kingdom of Aksum” | Kingdom of Aksum | its king led a campaign to the Nile |
   | `others` | `state/roman-empire` | Q2277 | Roman Empire | it fought and made peace with Kush |
   | `others` | `state/abbasid-caliphate` | Q12536 | Abbasid Caliphate | its caliph received a prince of Makuria |
   | `others` | `state/mamluk-sultanate` | the item of the article “Mamluk Sultanate” | Mamluk Sultanate | its armies went to Dongola |
   | `others` | `state/ottoman-empire` | Q12560 | Ottoman Empire | it held Suakin |
   | `others` | `state/muhammad-ali-dynasty` | Q142913 | Muhammad ʿAli dynasty | its governors ruled from Khartoum |

   **Kerma:** Q1739282 is the item of the kingdom. Its page at Wikidata, read on 26 December 2026, has the label “Kerma kingdom”, is a historical country (P31) and has the capital Q1107569. Q1107569 is the town and the site, and it is `place/kerma`.
6. **The shared subjects that are at home elsewhere.** “The shared subjects” of this folder's README has the table. Write the list by hand `ingest/selected/shared.json`, with the step `{ "name": "shared", "run": "selected", "stage": "objects", "list": "shared" }` behind `im` and before `wikidata`, so that the importer joins its items to these records and makes no second one:

   | `id` | `own` | `kind` | `label` | `desc` | What binds it, with its source |
   |---|---|---|---|---|---|
   | `state/roman-empire` | none: the registry gives it no home | `empire` | Roman Empire | An empire that held Egypt and met Kush at the First Cataract. | `tie`: “Rome made peace with Kush at Samos.” |
   | `state/abbasid-caliphate` | `iraq` | `caliphate` | Abbasid Caliphate | A caliphate with its seat in Iraq, to which a prince of Makuria travelled in 836. | `tie`: “Georgios of Makuria travelled to the caliph in Iraq.” |
   | `state/mamluk-sultanate` | `egypt` | `sultanate` | Mamluk Sultanate | A state with its seat in Cairo, whose armies went to Dongola in the thirteenth and fourteenth centuries. | `tie`: “The Mamluk sultans sent armies to Dongola.” |
   | `state/ottoman-empire` | `turkey` | `empire` | Ottoman Empire | An empire with its seat in Istanbul, which held the port of Suakin. | `tie`: “The Ottomans held Suakin.” |
   | `state/muhammad-ali-dynasty` | `egypt` | `dynasty` | Muhammad ʿAli dynasty | The family that ruled Egypt from 1805, and Sudan through its governors. | `tie`: “Its army went up the Nile in 1820.” |
   | `topic/hadrami-diaspora` | `yemen` | `history` | Hadrami families abroad | Families from Hadramawt who settled over the sea, also in Port Sudan and Suakin. | `tie`: “Hadrami families live in Suakin and Port Sudan.” |

   Each `tie` is read in an opened source; if the source says it otherwise, write what it says. These are short records: no account and no page text, because the home museum writes them.
7. **The flag `contested`** for persons, events and all others comes from `contested` of `ingest/wikidata.json`, rows `["Q…","label as it stands in the data","reason"]`. `schema/caution.json` flags nobody. A flagged record has no page until its frame is written and read; the flag itself stays for good. The rule: every event that a row of section 2 of the frames names. At least these, each with its row as the reason; the Q number is read from the harvest:
   - “First Sudanese Civil War”, “Second Sudanese Civil War”, “War in Darfur”, “Sudanese civil war (2023–present)”, “El Fasher massacre”, “Khartoum massacre”.
   - “October 1964 Revolution”, “1985 Sudanese coup d'état”, “1989 Sudanese coup d'état”, “2019 Sudanese coup d'état”, “2021 Sudanese coup d'état”, “Sudanese revolution”.
   - “Mahdist War” Q31944, “Siege of Khartoum”, “Battle of Omdurman” Q1137302, “Slavery in Sudan” Q954778, “2011 South Sudanese independence referendum”.
   A person who only took part in such an event is not flagged: the frame stands on the event.
8. **Who has no record.** The engine leaves out whom it must; the order names nobody and counts them as one number, and so does every table, report, proof, question and pull request. Nobody writes a title, a label, a Q number or a reason beside a person without a record. Whoever thinks that a record came through wrongly stops and tells the lead of the museum outside the repository.
9. `schema/first-rank.json`: `person`, `event` and `monument` get the slug of every person, event and monument of the table of step 4 whose item has 25 sitelinks or more. For each write the entry under `none` of `schema/picture-links.json` (`about`, `not` [], `lead` [], `add` [], `none`) with `why` “No picture is imported yet; order D-06 brings the pictures.”
10. Write `ingest/wikidata.json`: `v` 1; `max_records` 80000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` and `leave_out` empty at first; `contested` with the rows of step 5. Add the step `wikidata` after `im`. Plan, read, import.
11. **A ruler of Darfur or Taqali after 1821** gets the edge `in_period` to `period/sultanates` in `rels` of `schema/record-fixes.json`, with its source: the ring by the year alone would be wrong for them.
12. **A person of South Sudan** is told to 9 July 2011. An office that begins after that day is dropped by a row in `leftOut` of `schema/record-fixes.json`.
13. Read `ingest/reports/joins.md` whole. Write `docs/work-orders/proof/D-04-must-not-miss.md`: one row for each entry of the lists that has a record, with its id. A state, an event or a work without a record gets a line of its own under the table. Persons without a record are one number there, without a name and without a reason. The sample of the second reader goes into `docs/work-orders/proof/D-04-reader.md`.
14. Second reader, then repair, then the end of “Run an import”.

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
| `python3 -I docs/work-orders/proof.py table docs/work-orders/names.md 100` | 0 open: each row has its Q number and last its record; the names without a record are one number |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-04-must-not-miss.md` | one row for each entry that has a record; 0 open; one number for the persons without one |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-04-reader.md 200` | 200 rows, 0 open |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag |
| `node .engine/bin/museum.ts check registry` | no fault: every shared subject that is there has the right `own` |
| `python3 -I -c "import json;print(len(json.load(open('ingest/selected/shared.json'))['records']))"` | 6 |
| `for s in kerma kush nobadia makuria alwa funj-sultanate darfur-sultanate mahdist-state anglo-egyptian-sudan; do if ! grep -q '"id":"state/'$s'"' data/state/*.jsonl; then echo $s; fi; done` | prints nothing |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |
| `node .engine/bin/museum.ts check own-voice`, then `cat reports/own-voice-labels.md` | passes; “None.” |
| `python3 -I -c "import json;n=[r['name'] for r in json.load(open('schema/own-voice.json'))['names']];print(len(n),n==sorted(n))"` | 3 True, or more with True |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard and the odd-facts pass dropped, as numbers; the one number of the private lists.
