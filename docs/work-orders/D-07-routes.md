# D-07 · Roads and crossings

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-02; E-12; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL |
| May run beside | D-03 to D-06; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 8 routes by hand (the list of “Steps”) |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the well, the cataract, the port. Each stop has a source that names it on this road.

## Read

- The engine's `contracts/routes.md`, sections 3.4 and 6; `docs/engineering/06-registry.md`, the row of the pilgrims' road.
- `docs/engineering/03-information-architecture.md`, section 2.13; “Records by hand” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; `ingest/own-manifest.jsonl`; `data/route/` by the import; `site/addresses.lock`.
- Not to be touched: places. A stop without a record stays a named point.

## Steps

1. Read `HARVEST-STATUS.md`. Write `ingest/routes.json` with the defaults of `contracts/routes.md`, section 9: `v` 1, `near_km` 2, `gap_km` 2, `min_stops` 2, `to` {}.
2. Write these eight, each with three stops or more, each stop with the source that names it on this road, in the source's order, and each with its `tie`:

   | `id` | The road, and where its stops are read first | `tie`, to be read in the source |
   |---|---|---|
   | `route/sudan-pilgrim-road` | The Sudan road of the pilgrims: Darfur, Sennar, Suakin, and over the sea to Jeddah. Its stops are read in Burckhardt 1819, who went from Shendi to Suakin | “Pilgrims from the west crossed Darfur and Sennar to Suakin.” |
   | `route/darb-el-arbain` | “Darb El Arba'īn” Q12211544: from Darfur to Asyut in Egypt. Browne, Travels in Africa, Egypt, and Syria, 1799, went it in 1793. People held as slaves were taken along it: the page says so, with who counted | “The road began at Kobbei in Darfur.” |
   | `route/nile-cataracts` | “Cataracts of the Nile” Q649907: the six cataracts from Aswan to the north of Khartoum, in the order of the river | “Five of the six cataracts lie in Sudan.” |
   | `route/korosko-road` | The road over the Nubian Desert from Korosko to Abu Hamad, which cuts off the great bend of the Nile: read in a traveller of the nineteenth century | “The road ended at Abu Hamad.” |
   | `route/meroe-to-the-red-sea` | From the Nile at Berber to Suakin: Burckhardt 1819 and Gleichen, The Anglo-Egyptian Sudan, 1905 | “The road ran from Berber to Suakin.” |
   | `route/piye-down-the-nile` | The way of Piye from Napata to Memphis, by his own stela: Breasted, Ancient Records of Egypt, volume 4, 1906 | “Piye set out from Napata.” |
   | `route/burckhardt-1813-1814` | The two journeys of Burckhardt in Nubia, 1813 and 1814, by his own pages: `source/burckhardt-nubia-1819` | “He crossed the desert to Shendi.” |
   | `route/sudan-railway` | “Sudan Railways”: Wadi Halfa, Abu Hamad, Atbara, Khartoum, Port Sudan, in the order of the line | “The line runs from Wadi Halfa to Khartoum.” |
3. `route/sudan-pilgrim-road` is an id of the registry: it stays letter by letter. `route/central-sahara-roads` has its home in Algeria's museum: this museum writes a short record of it with the registry's id only when a source of the harvest ties it to Darfur.
4. A line on the map is drawn only where a source has the line. Else the stops are points. A stop alone does not bind a road to this land: without `tie`, an area or an edge to a place the road gets no page, and no check says so.
5. Add the two steps of the stage `routes` behind the last step of an earlier stage and before `library`. Import, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Where a source tells that people were driven along a road as slaves, the `desc` of the road says so in one sentence, with the source. No road is told as trade in goods alone when its source counts people.
- The river journey of 1884 and 1885 to Khartoum belongs to D-50a and is no route.
- No name and no distance comes from al-Thurayya.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a road crosses the Hala'ib Triangle or Abyei: give its stops with the note of the README, and ask before a line is drawn.

## Done when

| Command | Result |
|---|---|
| `wc -l data/route/*.jsonl` | at least 5 and at most 8 records by hand |
| `for p in route/sudan-pilgrim-road route/darb-el-arbain route/nile-cataracts route/korosko-road route/meroe-to-the-red-sea route/piye-down-the-nile route/burckhardt-1813-1814 route/sudan-railway; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints only the roads that wait for a book, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more, each stop its `s`, and the distances show no jump back that the source does not tell |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads: stops, stops with a record, sources.
