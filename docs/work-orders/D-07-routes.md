# D-07 · Roads and crossings

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-02; E-12; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL |
| May run beside | D-03 to D-06; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 9 routes by hand (the list of “Steps”) |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the well, the cataract, the port. Each stop has a source that names it on this road.

## Read

- The engine's `contracts/routes.md`, sections 3.4 and 6; `docs/engineering/06-registry.md`, the row of the pilgrims' road.
- `docs/engineering/03-information-architecture.md`, section 2.13; “Records by hand” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; `schema/kinds.json`; two steps in `ingest/order.json`; `ingest/own-manifest.jsonl`; `data/route/` by the import; `site/promises.json`, one line; `site/addresses.lock`.
- Not to be touched: places. A stop without a record stays a named point.

## Steps

1. Read `HARVEST-STATUS.md`. Write `ingest/routes.json` with the defaults of `contracts/routes.md`, section 9: `v` 1, `near_km` 2, `gap_km` 2, `min_stops` 2, `to` {}.
2. `journey` and `river-route` are kinds of this museum: add under `kinds` of `schema/kinds.json` the class `route` with `"river-route": ["way along a river", "ways along a river"]` and `"journey": ["journey", "journeys"]`.
3. Write these nine, each with three stops or more, each stop with the source that names it on this road, in the source's order:

   | `id` | `kind` | `label` | `desc` | Where its stops are read first | `tie`, to be read in the source |
   |---|---|---|---|---|---|
   | `route/sudan-pilgrim-road` | `pilgrim-route` | The Sudan road of the pilgrims | A road of pilgrims from Darfur through Sennar to Suakin, and over the sea to Jeddah. | Burckhardt 1819, who went from Shendi to Suakin | “Pilgrims from the west crossed Darfur and Sennar to Suakin.” |
   | `route/darb-el-arbain` | `caravan-route` | The road of forty days | A desert road from Darfur to Asyut in Egypt. Traders drove camels and people held as slaves along it. | the article “Darb El Arba'īn” Q12211544; Browne, Travels in Africa, Egypt, and Syria, 1799, who went it in 1793, with who counted the people | “The road began at Kobbei in Darfur.” |
   | `route/nile-cataracts` | `river-route` | The cataracts of the Nile | Six stretches of rock and fast water between Aswan and the north of Khartoum. | the article “Cataracts of the Nile” Q649907, in the order of the river | “Five of the six cataracts lie in Sudan.” |
   | `route/korosko-road` | `caravan-route` | The road from Korosko to Abu Hamad | A road over the Nubian Desert that cuts off the great bend of the Nile. | a traveller of the nineteenth century, by the printed page | “The road ended at Abu Hamad.” |
   | `route/meroe-to-the-red-sea` | `caravan-route` | From Berber to Suakin | A road from the Nile at Berber over the hills to the Red Sea. | Burckhardt 1819 and Gleichen, The Anglo-Egyptian Sudan, 1905 | “The road ran from Berber to Suakin.” |
   | `route/piye-down-the-nile` | `journey` | The way of Piye down the Nile | The way of King Piye from Napata to Memphis, as the king's own stela tells it. | Breasted, Ancient Records of Egypt, volume 4, 1906, the stela of Piye | “Piye set out from Napata.” |
   | `route/burckhardt-1813-1814` | `journey` | The journeys of Burckhardt in Nubia | Two journeys of Johann Ludwig Burckhardt in 1813 and 1814, along the Nile and from Shendi to the Red Sea. | `source/burckhardt-nubia-1819`, by the printed page | “Burckhardt crossed the desert to Shendi.” |
   | `route/sudan-railway` | `railway` | The railway of Sudan | A railway from Wadi Halfa over the desert to Khartoum and to the Red Sea. | the article “Sudan Railways”: Wadi Halfa, Abu Hamad, Atbara, Khartoum, Port Sudan, in the order of the line | “The line runs from Wadi Halfa to Khartoum.” |
   | `route/central-sahara-roads` | `caravan-route` | Roads across the central Sahara | Desert roads between the towns of the northern Sahara and the lands south of it. Their page is that of Algeria's museum. | a source of the harvest that names Darfur or another place of this land on them | “A road of the Sahara reached Darfur.” |

   A `desc` or a `tie` that the opened source says otherwise is written as the source says it.
4. `route/sudan-pilgrim-road` is an id of the registry: it stays letter by letter. `route/central-sahara-roads` has its home in Algeria's museum: a short record with `own: "algeria"`. `check:launch` asks for it. If no source ties it to this land, that is a case for “Stop and ask”.
5. A line on the map is drawn only where a source has the line. Else the stops are points. A stop alone does not bind a road to this land: without `tie`, an area or an edge to a place the road gets no page, and no check says so.
6. Add the two steps of the stage `routes` behind the last step of an earlier stage and before `library`. Import, check, build, `addresses:lock`. With the first page of a road in `dist/route/`, add the line `"route": "/route/"` to `families` of `site/promises.json`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Where a source tells that people were driven along a road as slaves, the `desc` of the road says so in one sentence, with the source. No road is told as trade in goods alone when its source counts people.
- The river journey of 1884 and 1885 to Khartoum belongs to D-50a and is no route.
- No name and no distance comes from al-Thurayya.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- no opened source ties `route/central-sahara-roads` to this land: write the row for `engine` that asks whether the registry should name Sudan there;
- a road crosses the Hala'ib Triangle or Abyei: give its stops with the note of the README, and ask before a line of the road is drawn there.

## Done when

| Command | Result |
|---|---|
| `cat data/route/*.jsonl` piped to `grep -c '"by":"ingest/selected-routes"'` | at least 6 and at most 9 records by hand |
| `for p in route/sudan-pilgrim-road route/darb-el-arbain route/nile-cataracts route/korosko-road route/meroe-to-the-red-sea route/piye-down-the-nile route/burckhardt-1813-1814 route/sudan-railway route/central-sahara-roads; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints only the roads that wait for a book, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more, each stop its `s`, and the distances show no jump back that the source does not tell |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads: stops, stops with a record, sources.
