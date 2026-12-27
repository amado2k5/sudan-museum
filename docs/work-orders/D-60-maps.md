# D-60 · The maps

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-02, which wrote the outline of the country; D-04, which wrote `docs/work-orders/names.md`; E-09; the extract of OpenStreetMap for Sudan and South Sudan and the terrain in the harvest |
| May run beside | every order of groups A and B after D-04; it changes no record |
| Model | Sonnet |
| Size | frame `[21.5, 3, 39, 23.5]`, zooms 4 to 12; the number of tiles comes from the plan of the builder. On 26 December 2026 the harvest of Sudan had not started |
| Second reader | no |

## Goal

Every place page shows where it lies, and the map shows the land with its rivers and hills, its five directions and its places by ring. It reaches as far south as the museum's history does. Each map says which border it shows, and where states disagree about one, it says so on its face.

## Read

- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word.
- `docs/engineering/03-information-architecture.md`, section 2.30; `docs/engineering/05-editorial-frames.md`, the rows on Abyei and on the Hala'ib Triangle.
- The engine's `docs/runbook.md`: the tile budget.

## Inputs

- `/Volumes/LaCie/sudan-museum-raw/`: the extracts, the Copernicus tiles, ESA WorldCover, Natural Earth: “Count the harvest” first; if one has no line, ask for it and build without that layer.
- The slice's map draws degrees and points only. `map.known` in `museum.json` holds the two pairs that the check `positions` reads. It takes two and no more, so it stays.
- **Example:** the settings of the engine's `contracts/maps.md`, section 9; a row of `pairs`: `{"shape":"Northern","place":"place/northern-state"}`.
- The outline `schema/geo/units-1.json`, the keys `units` and `pairs` of `ingest/maps.json` (D-02) and `docs/work-orders/names.md` (D-04) are there and stay as they are.
- **Files that this order writes:** the other keys of `ingest/maps.json`; `site/static/map-sudan.svg`; `schema/geo/water.json`; `site/strings/en.json` for the sentence of step 4; `derived/` (not in git).

## Steps

1. Branch `wo/D-60-maps` from `main`. Count the harvest for the map's sources.
2. **The frame.** `map.frame` of `museum.json` reaches 3° north, because the museum tells the south to 9 July 2011: look that it is `[21.5, 3, 39, 23.5]`, and that Juba, Torit and Yambio lie inside. This order does not change it; another number is a question.
3. Add to `ingest/maps.json`, as `contracts/maps.md`, section 9, says: `frame` from `museum.json`; `zooms` [4, 12]; `detail_tiles` 6000; `osm` the extracts; `overlays` empty but for the line of step 4; `notes` the sentences of step 4; `no_points` empty. `units` and `pairs` stand there from D-02.
4. **Borders.** Draw the coast, the rivers and the outlines of the states in one weight. **The line between Sudan and South Sudan is drawn as it was on 9 July 2011:** an overlay of `ingest/maps.json` with `name` “The line between Sudan and South Sudan, 9 July 2011”, `date` 2011, `frame` “05-editorial-frames.md, the separation of South Sudan in 2011; Abyei”, `asked_in` “2.30”, and `from`, a file of the harvest whose licence is open and whose year is known. It ends on both sides of Abyei. The small drawing on a record page has no border, as section 2.30 says. **Every other map says which border it shows,** as text beside it, without a click, at every size, in the place of the sentence `map.lines` of the slice: “This map shows the states of Sudan as they are today, and the line between Sudan and South Sudan of 9 July 2011.” A map in a ring before 2011 has the same sentence, so nobody takes the line for one of that ring. **No line is drawn** at the Hala'ib Triangle, Bir Tawil, Abyei and al-Fashaga until question 1 of the README is answered: the land stands without a line there. Three sentences more stand beside every map as text, never in the picture: “The Hala'ib Triangle, which Egypt administers and Sudan claims.”, “Abyei, whose final status has not been agreed.” and “South Sudan became independent on 9 July 2011. This museum tells its history to that day and no further.”
5. **One known pair for each direction.** Before a tile is built, prove that no source has its columns exchanged:

   | Direction | The pair |
   |---|---|
   | north | “Wadi Halfa” north of “Atbara” |
   | east | “Port Sudan” north of “Kassala” |
   | between the Niles | “Khartoum” north of “Sennar” |
   | south | “Malakal” north of “Juba” |
   | west | “El-Obeid” east of “El Fasher” |

6. Build in three steps, and read the output of each before the next: `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"`; `uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out derived/tiles`; `node .engine/tools/maps/tile-list.mjs --from derived/tiles --out derived/tiles.json`. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom, the credit line and the writes of an upload: compare them with “R2 writes are shared” of the runbook. The still map `site/static/map-sudan.svg` has at most 40,000 bytes.
7. Set the whole credit line on every map, from the layers that were drawn. The small drawing on a record page shows rivers, coast and one point, and no border.
8. Look at `/map/`, a place, a road and a direction at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/D-60-looks.md` (page, width, theme, scripts, the notes are seen, and last what was found).

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No camp, base, front line or closed military place gets a point, and no map of the war since 2023 is made.
- Old maps are objects, not layers: `overlays` holds the line of step 4 and nothing else.
- The five directions have one weight and one ground.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- no file of the harvest has the line of 2011 with an open licence and a year: build the map without it, and leave the first half of the sentence of step 4 alone on the page;
- two sources draw the border of 2011 differently at a place that the two notes do not cover;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask.

## Done when

| Command | Result |
|---|---|
| `ls -l site/static/map-sudan.svg` | at most 40,000 bytes |
| `python3 -I docs/work-orders/proof.py lies D-60` | five pairs, all right |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']),json.load(open('museum.json'))['map']['frame'])"` | 18 [21.5, 3, 39, 23.5] |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more |
| `grep -c -e 'which Egypt administers and Sudan claims' -e 'whose final status has not been agreed' dist/map/index.html` | 1 or more, and both sentences are read on the page |
| `grep -c 'the line between Sudan and South Sudan of 9 July 2011' dist/map/index.html` | 1 or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-60-looks.md 48` | 0 open; the notes are seen in each |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait.
