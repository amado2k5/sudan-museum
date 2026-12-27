# D-02 · Places: the gazetteer

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-01; E-01; E-09, for its tool `tools/maps/build-geo.py`; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL, with the manifest lines of `index/` and an outline of the 18 states under an open licence |
| May run beside | D-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: Sudan has no harvest yet. Estimated 1,000 to 3,000 records, from rule A in `contracts/places.md`, section 4.2 (Syria 1,433, Iraq 1,706, Turkey 4,901) |
| Second reader | no |

## Goal

The museum has the outline of its land, which the next orders read, and the towns, villages, rivers, hills and ancient sites, each with its position, its state, its direction and its names in its own scripts. A visitor who types the name of a home town finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, settings (section 8), report (section 9). The engine's `contracts/maps.md`, sections 5, 6 and 9: the shapes and their settings.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.4, 2.6, 2.11 and 4; `docs/engineering/01-concept.md`, sections 5 and 6.
- “Read the state first”, “Run an import”, “Records by hand” and “The south” of this folder's README.

## Inputs

- Manifest sources, when they have lines: `wikidata` (`entities`), `pleiades`, `hdx`, `index/`. Count them with “Count the harvest”.
- The check lists `index/must-not-miss/places-top-1000.json` and `buildings-and-sites-top-800.json`.
- Record class made: `place`. Examples, `data/place/selected-first-00.jsonl`: `place/old-dongola` (kind `ancient-city`) and `place/northern-state`: `{"id":"place/northern-state","kind":"state-of-sudan",…,"rel":[["in_area","area/north",{"s":3}]],"ext":{"wikidata":"Q310118"},"x":{"unit":"northern",…}}`.
- Not to be touched: `ingest/selected/first.json`. The importer must join its five places and not make them twice.

## Steps

1. Read `HARVEST-STATUS.md`. If Sudan is NOT STARTED, or if `index/` has no manifest line, stop: this order waits. Look that E-01 and E-09 are merged in the engine.
2. **The outline of the country, first of all.** `contracts/places.md` and `contracts/im.md` read `schema/geo/`, so it is there before the first plan. Write `ingest/maps.json` with one key: `units`, the file of the states of Sudan from the harvest. Then run the engine's `tools/maps/build-geo.py`, with the arguments that its own help prints. It writes `schema/geo/units-1.json`, with `source`, `licence`, `credit` and `year` at its head. The key `pairs` comes in step 10. The metadata of geoBoundaries for its file of Sudan's states, read on 26 December 2026, counts 19 shapes, says CC BY 3.0 IGO, and gives the year 2020. So one shape is no state: read the names of the shapes. If it is Abyei, it stays in the outline without a pair and is no unit, by step 4. The outline of the country is these shapes together: the land as it is today. The places of today's South Sudan lie outside it and come by the list of step 7. D-60 adds the other keys of `ingest/maps.json` and builds the map; it does not write the outline again.
3. **The 18 states.** Write one row for each into `units` of `schema/admin.json`: `{ "unit", "kind": "state-of-sudan", "name", "item": "Q…" }`, `item` being the Q number of the state, **without `record`**: the importer makes the id of a place from the label of its item, and a unit that names a record that is not there stops the run. The units, by direction: **north** `northern`, `river-nile`; **east** `red-sea`, `kassala`, `gedaref`; **between-the-niles** `khartoum`, `gezira`, `sennar`, `blue-nile`; **south** `white-nile`; **west** `north-kordofan`, `south-kordofan`, `west-kordofan`, `north-darfur`, `west-darfur`, `central-darfur`, `south-darfur`, `east-darfur`. The list was read in the article “States of Sudan” Q746290 (revision 1388317618), which counts 18. Only the slice's row `northern` gets `"record":"place/northern-state"` now, because that record is there.
4. **Abyei is no unit.** Its final status has not been agreed: it is a `place` of the kind `region` with the flag `contested`, by a row in `contested` of `ingest/places.json`, and stands in no state's list. The same rows for the “Hala'ib Triangle” Q796684, for “Bir Tawil” and for al-Fashaga, whose item is read in the harvest.
5. **The line between two directions is the line between states.** Write the items of the states into `units` of their direction in `schema/areas.json`, by the list of step 3: north 2, east 3, the land between the Niles 4, south 1, west 8. **The values are Q numbers:** `contracts/places.md`, section 3.4, asks whether the item itself is a unit, and `item` in `schema/admin.json` ties each unit to its item. The nearest unit wins. A single place says its own direction by a row in `rels` of `schema/record-fixes.json`, as in step 6. Northern State is Q310118; the other seventeen are read from their entity files. A first plan in which no place has a direction means that this step is not done.
6. **The Butana lies in the east** (concept, section 5), but its western sites lie in River Nile state. A place whose cited source says that it lies in the Butana gets `area/east` by a row in `rels` of `schema/record-fixes.json`, with `alone` true and the words of the source: “Meroë” Q5780, “Naqa”, “Musawwarat es-Sufra”, by the article Meroë, revision 1391550011: “There were two other Meroitic cities in Butana”. No other place is moved without such a sentence.
7. **The south.** The importer gives a place in today's South Sudan no direction. So write a list by hand, `ingest/selected/south.json`, with the step `{ "name": "south", "run": "selected", "stage": "objects", "list": "south" }` behind `first-records`. These fifteen records, each complete here. A `desc` whose year or place the opened article does not say is changed to what it says:

   | `id` | `kind` | `label` | `desc` | Article |
   |---|---|---|---|---|
   | `place/kodok` | `town` | Kodok | A town on the White Nile, once called Fashoda, the seat of the Shilluk kings. | “Kodok” Q1888763 |
   | `place/malakal` | `city` | Malakal | A city on the White Nile, below the mouth of the Sobat. | “Malakal” |
   | `place/juba` | `city` | Juba | A city on the White Nile, the seat of the government of Southern Sudan from 2005. | “Juba” |
   | `place/bor` | `town` | Bor | A town on the east bank of the White Nile, in the land of the Bor Dinka. | “Bor, South Sudan” Q893274 |
   | `place/wau` | `city` | Wau | A city on the Jur River, in the west of the south. | “Wau, South Sudan” |
   | `place/rumbek` | `town` | Rumbek | A town in the land of the Agar Dinka, between Wau and Juba. | “Rumbek” |
   | `place/torit` | `town` | Torit | A town in the far south-east, below the Imatong Mountains. | “Torit” |
   | `place/renk` | `town` | Renk | A town on the east bank of the White Nile, in the north of Upper Nile. | “Renk, South Sudan” |
   | `place/nasir` | `town` | Nasir | A town on the Sobat, in the land of the Nuer. | “Nasir, South Sudan” |
   | `place/gondokoro` | `former-settlement` | Gondokoro | A river station near Juba, from which travellers of the nineteenth century went south. | “Gondokoro” |
   | `place/sudd` | `region` | The Sudd | A wide marsh of papyrus and reeds, through which the White Nile flows. | “Sudd” |
   | `place/sobat-river` | `river` | Sobat River | A river from the east, which meets the White Nile above Malakal. | “Sobat River” |
   | `place/boma-national-park` | `protected-area` | Boma National Park | A park on the grass plains near the border with Ethiopia. | “Boma National Park” |
   | `monument/jonglei-canal` | `water-work` | Jonglei Canal | A canal past the Sudd, begun in 1978 and left unfinished since 1984. | “Jonglei Canal” |
   | `place/upper-nile` | `province` | Upper Nile | The land on both sides of the White Nile around Malakal, a province and later a state of Sudan until 9 July 2011. | “Upper Nile (state)” |

   Each has `["in_area","area/south"]`, its position and its Q number from its item, its names in its own languages with their source, and two rows in `src`: the item and the article. The chief place is `place/kodok`. No fact after 9 July 2011 enters.
8. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 20000; `expect` {"records": the number of the first plan, "within": 0.15}; `nature_wikipedias` 5; `pleiades_only` true once Pleiades has a line, else false; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `hold_types`, `keep`, `leave_out` empty; `contested` the four rows of step 4; `name_languages`: `en` Latn; `ar` Arab; `bej` Latn and Arab; `fia` Latn and Copt; `fur` Latn; `zag` Latn; `din` Latn; `nus` Latn; `shk` Latn; `onw` Copt; `cop` Copt; `grc` Grek; `egy` Egyp; `xmr` Mero and Merc.
9. Write the museum's rows of `schema/wikidata-types.json` for “state of Sudan” and “locality of Sudan”, in the shape `[Q, label, class, kind]`. Read both Q numbers from the harvest: the item of Northern State Q310118 names its type. The kinds stand in `schema/kinds.json`.
10. Add the step `{ "name": "places", "run": "places", "stage": "places" }` after `base`. **Plan, and take the ids of the 18 states from the plan:** the record whose Q number is that of the state. Write them as `record` into the 18 rows of `schema/admin.json`, and as `pairs` into `ingest/maps.json`, one row for each state, `{ "shape", "place" }`, the name of the shape letter by letter. Run `build-geo.py` again. Plan a second time, read it, and import, as “Run an import” says; the gate writes `x.unit` on each of the 18 places.
11. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, state, direction, position, name in Arabic, and last the record or the reason. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
12. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A place that war has emptied is told as a town with its history. No place gets the word “former” from an article on the war.
- A place of Egyptian Nubia keeps its page when the museum's rings reach it, as `place/qasr-ibrim` does; it says that it lies in Egypt today.
- No name is written from memory, in any script.
- No place of the south gets a fact after 9 July 2011.
- The height of a place is written by the importer: the number of Wikidata when it has a source, else that of the height model, with those words. Nobody types a height.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from the number that you set in `expect.records`;
- the importer makes a second record of a place in the list `south`;
- a state lies in two directions by its own sources;
- the only outline in the harvest has no open licence, or fewer than 18 shapes, or a shape beside the 18 states that is not Abyei: this order waits for `ground-work`, because D-03 cannot run without the outline.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;d=json.load(open('schema/geo/units-1.json'));print([bool(d.get(k)) for k in ('source','licence','credit','year')],len(json.load(open('ingest/maps.json'))['pairs']))"` | `[True, True, True, True] 18` |
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `python3 -I -c "import json;u=json.load(open('schema/admin.json'))['units'];print(len(u),sum('record' in x for x in u))"` | 18 18 |
| `cat data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | the first is at most 5% of the second; each such place is listed in `ingest/reports/places.md` |
| `for p in place/kodok place/suakin place/sennar place/el-fasher place/old-dongola place/juba; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by direction; how many places have a name in Arabic, Nobiin, Beja, Dinka and Nuer.
