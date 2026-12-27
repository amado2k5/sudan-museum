# D-60 · The maps

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-02, which wrote the outline of the country; D-04, which wrote `docs/work-orders/names.md`; D-66, which writes the notes on land; E-09, the tools of the land; E-15, the moving map in the browser; the extract of OpenStreetMap for Sudan and South Sudan and the terrain in the harvest |
| May run beside | every other order of groups A and B after D-04 and D-66; it changes no record |
| Model | Sonnet |
| Size | frame `[21.5, 3, 39, 23.5]`, zooms 4 to 12; the number of tiles comes from the plan of the builder. On 26 December 2026 the harvest of Sudan had not started |
| Second reader | yes: an agent with no part in the work looks at four places, at three zooms, in both themes |

## Goal

Every place page shows where it lies. The map shows the Niles: sand without relief, dark broad rivers, a narrow green strip, and the wetland of the south easy to see. The visitor moves over it by hand or by key, by direction and by ring, as far south as the museum's history reaches. It draws no border and says so.

## Read

- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word. The contract that E-15 brings for the moving map.
- `docs/engineering/03-information-architecture.md`, section 2.30; `docs/engineering/04-design-system.md`, on the map; `docs/engineering/05-editorial-frames.md`, the rows on Abyei, on the Hala'ib Triangle and on the separation of South Sudan.
- The engine's `docs/runbook.md`: the tile budget, and “The media release is public”.

## Inputs

- `/Volumes/LaCie/sudan-museum-raw/`: the extracts, the Copernicus tiles, ESA WorldCover, Natural Earth: “Count the harvest” first; if one has no line, ask for it and build without that layer.
- **`site/map-styles.json` is there and is not changed.** It holds the colours of the land in both themes; `background` is the page's ground, and `point` the token of a place: `#6A1E47` by day and `#EBA9CB` by night. If it is not there, stop and tell.
- The slice's map is the function `mapPage` in `site/templates/tools.ts` and `site/scripts/map.js`: a net of degrees, and the points in `search/map.json`. This order replaces them. `map.known` in `museum.json` holds the two pairs that the check `positions` reads. It takes two and no more, so it stays.
- **Example:** the settings of the engine's `contracts/maps.md`, section 9; a point: `[lat, lon, id, name, group, step 1 to 3, rank 0 to 99, name in its own script or null, its language or null]`.
- The outline `schema/geo/units-1.json`, the keys `units` and `pairs` of `ingest/maps.json` (D-02) and `docs/work-orders/names.md` (D-04) are there and stay as they are.
- **Files that this order writes:** the other keys of `ingest/maps.json`; `derived/tiles/tiles.json`, in git, at this exact path; `derived/geo/overlays/`, when step 4 has a source; `site/static/map-sudan.svg`; `schema/geo/water.json`; `site/templates/map.ts`, the page, moved out of `site/templates/tools.ts`; `site/lib/map-points.ts`, the function that cuts the points into files; `site/strings/en.json`; `ingest/reports/private-lists.json`. `site/scripts/map.js` goes.

## Steps

1. Branch `wo/D-60-maps` from `main`. Count the harvest for the map's sources.
2. **The frame.** `map.frame` of `museum.json` reaches 3° north, because the museum tells the south to 9 July 2011: look that it is `[21.5, 3, 39, 23.5]`, and that Juba, Torit and Yambio lie inside. This order does not change it; another number is a question.
3. Add to `ingest/maps.json`, as `contracts/maps.md`, section 9, says: `frame` from `museum.json`; `zooms` [4, 12]; `detail_tiles` 6000; `osm` the extracts; `overlays` as step 4 says; `notes` the sentences of step 4; `no_points` empty. `units` and `pairs` stand there from D-02.
4. **No border is drawn,** not in the tiles, not in the still map and not in the small drawing of a record page. The outlines of the states join a place to its state and are not drawn. Under every map stand these sentences as text, always visible, with and without scripts; the first takes the place of `map.lines` of the slice, and the other two are those of D-66:
   - “This map draws no border. It shows the land from 3° to 23.5° north. South Sudan became independent on 9 July 2011: this museum tells the history of its land to that day and no further.”
   - “The Hala'ib Triangle, which Egypt administers and Sudan claims.”
   - “Abyei, whose final status has not been agreed.”

   **The line of 9 July 2011 is an overlay, off at first.** It is one row of `overlays`: `name` “The line between Sudan and South Sudan, 9 July 2011”, `date` 2011, `frame` “05-editorial-frames.md, the separation of South Sudan in 2011; Abyei”, `asked_in` “2.30”, `note` “Abyei, whose final status has not been agreed.”, and `from`, a file of the harvest whose licence is open and whose year is known. It ends on both sides of Abyei. The visitor turns it on, and its source and date stand beside it. Without such a file `overlays` stays empty, and the map is whole without it. **Hala'ib, Bir Tawil, Abyei and al-Fashaga** get no line, also not as an overlay, until question 1 of the README is answered.
5. **One known pair for each direction.** Before a tile is built, prove that no source has its columns exchanged:

   | Direction | The pair |
   |---|---|
   | north | “Wadi Halfa” north of “Atbara” |
   | east | “Port Sudan” north of “Kassala” |
   | between the Niles | “Khartoum” north of “Sennar” |
   | south | “Malakal” north of “Juba” |
   | west | “El-Obeid” east of “El Fasher” |

6. **Build the land,** in this order, and read the output of each command before the next. `build-geo.py` and `build-locator.py` print their arguments with `--help`; use them with the same work folder.

   ```sh
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out "$MUSEUM_WORK/tiles"
   uv run .engine/tools/maps/build-geo.py --help
   uv run .engine/tools/maps/build-locator.py --help
   node .engine/tools/maps/tile-list.mjs --from "$MUSEUM_WORK/tiles" --out derived/tiles/tiles.json
   ```

   `build-geo.py` writes `schema/geo/water.json` and the overlay; `schema/geo/units-1.json` must come out unchanged. `build-locator.py` writes the still map `site/static/map-sudan.svg`, at most 40,000 bytes: the slice's net of degrees is no still map and goes. `$MUSEUM_WORK/report.json` has the tiles and bytes by zoom, the credit line and the writes of an upload: compare them with “R2 writes are shared” of the runbook.
7. **The archives are not in git and nobody uploads them.** The two `.pmtiles` stay in `/Volumes/country-build/work/d-60/sudan/tiles/`. The hand-back has this line for the founder: “Please add the two files of `/Volumes/country-build/work/d-60/sudan/tiles/` to the release `media-packs` of `amado2k5/sudan-museum`, as section 4 of the runbook says.”
8. **The points.** `site/lib/map-points.ts` takes the records that `mapped` of the slice takes: places and monuments with a sure position and a page, no state, and nothing of `no_points`. It cuts them **by direction, and in a direction by step**: `/map/<direction>-<step>.json`, for example `/map/north-1.json`. Step 1 has the records of importance 1, step 2 those of importance 2, step 3 all others. A file holds at most 900 points in the order of rank, then of id; the next 900 go into `/map/<direction>-<step>-2.json`, and so on. No file is above 100 KB. `group` of a file is the direction, and `group` of a point is its ring, so that both choices of section 2.30 work. `first` of `/map/index.json` is `north-1.json`, because north is the first direction of the museum.
9. **The page.** `site/templates/map.ts` prints the blocks of section 2.30 in their order. The still map, the notes and the list of places stand first and are the whole page without scripts; the element of the engine's `site/kit/atlas.ts` lies over the still map only when tiles, index and points are there. The two choices, direction and ring, stay. The strings say when the map did not load. The whole credit line, from the layers that were drawn, stands under the map. The small drawing on a record page shows rivers, coast and one point.
10. Look at `/map/`, a place, a road and a direction at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/D-60-looks.md` (page, width, theme, scripts, the notes are seen, and last what was found).
11. **The second reader** looks at `/map/` at the zooms 6, 9 and 12, in both themes, at four places, one row for each of the 24 looks in `docs/work-orders/proof/D-60-reader.md` (place, zoom, theme, and last “right” or the fault):

   | What | Place |
   |---|---|
   | a great river | Khartoum, where the two Niles meet |
   | a mountain | Jebel Marra |
   | a town | Malakal, by the wetland of the south |
   | a disputed place | the Hala'ib Triangle |

   Right means: no line of a border, no name in the picture, no seam between two tiles.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No camp, base, front line or closed military place gets a point, and no map of the war since 2023 is made.
- Old maps are objects, not layers: `overlays` holds the line of step 4 and nothing else.
- The five directions have one weight and one ground.
- Nothing of the map is asked of another host.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `npm run check:built` or the browser asks another host for a part of the map;
- the contract of E-15 has no way for two choices, direction and ring: write what it has, and build the choice of the direction alone;
- two sources draw the line of 2011 differently at a place that the two notes do not cover;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask.

## Done when

| Command | Result |
|---|---|
| `ls -l site/static/map-sudan.svg` | at most 40,000 bytes |
| `git ls-files derived/tiles site/map-styles.json`, and `git diff --stat main -- site/map-styles.json schema/geo/units-1.json` | `derived/tiles/tiles.json` and `site/map-styles.json`, no `.pmtiles`; and nothing |
| `python3 -I docs/work-orders/proof.py lies D-60` | five pairs, all right |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']),json.load(open('museum.json'))['map']['frame'])"` | 18 [21.5, 3, 39, 23.5] |
| `find dist/map -name "*.json" -size +100k` | prints nothing |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more |
| `grep -c -e 'which Egypt administers and Sudan claims' -e 'whose final status has not been agreed' dist/map/index.html` | 1 or more, and both sentences are read on the page |
| `grep -c 'This map draws no border' dist/map/index.html` | 1 or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-60-looks.md 48` | 0 open: in both themes the map shows the land, the points, the sentences on borders and the credit, and the page is complete without scripts |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-60-reader.md 24` | 0 open, all right |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait; the line for the founder of step 7.
