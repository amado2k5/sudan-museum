# D-02 · Places: the gazetteer

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-01; E-01; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL, with the manifest lines of `index/` |
| May run beside | D-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: Sudan has no harvest yet. Estimated 1,000 to 3,000 records, from rule A in `contracts/places.md`, section 4.2 (Syria 1,433, Iraq 1,706, Turkey 4,901) |
| Second reader | no |

## Goal

The museum has the towns, villages, rivers, hills and ancient sites of the land, each with its position, its state, its direction and its names in its own scripts. A visitor who types the name of a home town finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, settings (section 8), report (section 9).
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.4, 2.6, 2.11 and 4; `docs/engineering/01-concept.md`, sections 5 and 6.
- “Read the state first”, “Run an import”, “Records by hand” and “The south” of this folder's README.

## Inputs

- Manifest sources, when they have lines: `wikidata` (`entities`), `pleiades`, `hdx`, `index/`. Count them with “Count the harvest”.
- The check lists `index/must-not-miss/places-top-1000.json` and `buildings-and-sites-top-800.json`.
- Record class made: `place`. Examples, `data/place/selected-first-00.jsonl`: `place/old-dongola` (kind `ancient-city`) and `place/northern-state`: `{"id":"place/northern-state","kind":"state-of-sudan",…,"rel":[["in_area","area/north",{"s":3}]],"ext":{"wikidata":"Q310118"},"x":{"unit":"northern",…}}`.
- Not to be touched: `ingest/selected/first.json`. The importer must join its five places and not make them twice.

## Steps

1. Read `HARVEST-STATUS.md`. If Sudan is NOT STARTED, or if `index/` has no manifest line, stop: this order waits. Look that the engine holds E-01.
2. **The 18 states.** Write one row for each into `units` of `schema/admin.json`: `{ "unit", "kind": "state-of-sudan", "name", "record" }`; `record` is the id of its place record (the key comes with the engine's pull request “points of the slices”; the gate then writes `x.unit` on the place). The units, by direction: **north** `northern`, `river-nile`; **east** `red-sea`, `kassala`, `gedaref`; **between-the-niles** `khartoum`, `gezira`, `sennar`, `blue-nile`; **south** `white-nile`; **west** `north-kordofan`, `south-kordofan`, `west-kordofan`, `north-darfur`, `west-darfur`, `central-darfur`, `south-darfur`, `east-darfur`. The list was read in the article “States of Sudan” Q746290 (revision 1388317618), which counts 18. The slice's row `northern` gets `"record":"place/northern-state"`.
3. **Abyei is no unit.** Its final status has not been agreed: it is a `place` of the kind `region` with the flag `contested`, by a row in `contested` of `ingest/places.json`, and stands in no state's list. The same rows for the “Hala'ib Triangle” Q796684, for “Bir Tawil” and for al-Fashaga, whose item is read in the harvest.
4. **The line between two directions is the line between states.** Write the items of the states into `units` of their direction in `schema/areas.json`, by the table of step 2: north 2, east 3, the land between the Niles 4, south 1, west 8. Look in the code of E-01 whether it compares Q numbers or keys, and write what it compares. A first plan in which no place has a direction means that this step is not done.
5. **The Butana lies in the east** (concept, section 5), but its western sites lie in River Nile state. A place whose cited source says that it lies in the Butana gets `area/east` by a row in `rels` of `schema/record-fixes.json`, with `alone` true and the words of the source: “Meroë” Q5780, “Naqa”, “Musawwarat es-Sufra”, by the article Meroë, revision 1391550011: “There were two other Meroitic cities in Butana”. No other place is moved without such a sentence.
6. **The south.** The importer gives a place in today's South Sudan no direction. So write a list by hand, `ingest/selected/south.json`, with the step `{ "name": "south", "run": "selected", "stage": "objects", "list": "south" }` behind `first-records`: “Kodok” Q1888763, “Malakal”, “Juba”, “Bor, South Sudan” Q893274, “Wau, South Sudan”, “Rumbek”, “Torit”, “Renk, South Sudan”, “Nasir, South Sudan”, “Gondokoro”, “Sudd”, “Sobat River”, “Boma National Park”, “Jonglei Canal”, “Upper Nile (state)”. Each has `in_area` to `area/south`, its position, its names, and a `desc` that tells it as a place of Sudan's history to 9 July 2011. The chief place is `place/kodok`.
7. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 20000; `expect` {"records": the number of the first plan, "within": 0.15}; `nature_wikipedias` 5; `pleiades_only` true once Pleiades has a line, else false; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `hold_types`, `keep`, `leave_out` empty; `contested` the four rows of step 3; `name_languages`: `en` Latn; `ar` Arab; `bej` Latn and Arab; `fia` Latn and Copt; `fur` Latn; `zag` Latn; `din` Latn; `nus` Latn; `shk` Latn; `onw` Copt; `cop` Copt; `grc` Grek; `egy` Egyp; `xmr` Mero and Merc.
8. Write the museum's rows of `schema/wikidata-types.json` for “state of Sudan” and “locality of Sudan”, in the shape `[Q, label, class, kind]`. Read both Q numbers from the harvest: the item of Northern State Q310118 names its type. The kinds stand in `schema/kinds.json`.
9. Add the step `{ "name": "places", "run": "places", "stage": "places" }` after `base`. Plan, read the plan, import, as “Run an import” says.
10. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, state, direction, position, name in Arabic, and last the record or the reason. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
11. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A place that war has emptied is told as a town with its history. No place gets the word “former” from an article on the war.
- A place of Egyptian Nubia keeps its page when the museum's rings reach it, as `place/qasr-ibrim` does; it says that it lies in Egypt today.
- No name is written from memory, in any script.
- No place of the south gets a fact after 9 July 2011.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from the number that you set in `expect.records`;
- the importer makes a second record of a place in the list `south`;
- a state lies in two directions by its own sources.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `python3 -I -c "import json;u=json.load(open('schema/admin.json'))['units'];print(len(u),sum('record' in x for x in u))"` | 18 18 |
| `cat data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | the first is at most 5% of the second; each such place is listed in `ingest/reports/places.md` |
| `for p in place/kodok place/suakin place/sennar place/el-fasher place/old-dongola place/juba; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by direction; how many places have a name in Arabic, Nobiin, Beja, Dinka and Nuer.
