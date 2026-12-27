# D-60 · The maps

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-02, which wrote the outline of the country; D-04, which wrote `docs/work-orders/names.md`; D-66, which writes the notes on land; **E-09,** the tools of the land; **E-15,** the moving map in the browser; the extract of OpenStreetMap for Sudan and South Sudan and the terrain in the harvest |
| May run beside | every other order of groups A and B after D-04 and D-66; it changes one key, `geop`, in `ingest/selected/first.json` |
| Model | Sonnet |
| Size | frame `[21.5, 3, 39, 23.5]`, zooms 4 to 12; the number of tiles comes from the plan of the builder. On 26 December 2026 the harvest of Sudan had not started, but the extract of OpenStreetMap was there (376,355,477 bytes) |
| Second reader | yes: an agent with no part in the work, with the real archives: by keyboard alone, with a screen reader, with two fingers, without scripts and without the archives; and at four places, at three zooms, in both themes |

## Goal

Every place page shows where it lies. The map shows the Niles: sand without relief, dark broad rivers, a narrow green strip, and the wetland of the south easy to see. The visitor moves over it by hand or by key and chooses a direction, as far south as the museum's history reaches. It draws no border and says so. Whoever has no script, no mouse or no sight of the screen has the same places in a list and the still map.

## Read

- The engine's `contracts/maps.md`, whole. Section 3.2 has the credits, word for word; section 4.1 the land; section 6a the moving map, its index, its points, its address and its words; section 6b the way of the archives.
- The engine's `docs/work-orders/E-15-the-moving-map.md`: what the kit does itself, and what a museum writes.
- `docs/engineering/03-information-architecture.md`, section 2.30; `docs/engineering/04-design-system.md`, section 12, on the map; `docs/engineering/05-editorial-frames.md`, the rows on Abyei, on the Hala'ib Triangle and on the separation of South Sudan.
- The engine's `docs/runbook.md`: the tile budget, “The media release is public”, and steps 4 and 5.

## Inputs

- `/Volumes/LaCie/sudan-museum-raw/`: the Copernicus tiles, ESA WorldCover, Natural Earth: “Count the harvest” first; if one has no line, ask for it and build without that layer.
- **The extract of OpenStreetMap** is `/Volumes/LaCie/country-museums/osm/extracts/sudan.osm.pbf`, with its box 21.7, 8.5, 38.8, 22.4 in `extracts.json`. It ends at 8.5° north: rivers farther south come from Natural Earth, and `inputs.ts` says what is missing. Its line in the manifest was not there on 26 December 2026: `inputs.ts` stops and names it; then ask `ground-work` for the line. No builder fetches a planet file or an extract.
- **`site/map-styles.json` is there and is not changed.** It holds the colours of the land in both themes; `background` is the page's ground, and `point` the token of a place: `#6A1E47` by day and `#EBA9CB` by night. `docs/engineering/04-design-system.md`, section 12, has the same table, and the check `map-styles`, which comes with E-09, reads the file.
- The slice's map is the function `mapPage` in `site/templates/tools.ts` and `site/scripts/map.js`: a net of degrees, and the points in `search/map.json`. This order replaces them. `map.known` in `museum.json` holds the two pairs that the check `positions` reads. It takes two and no more, so it stays.
- **The kit writes these itself,** so the museum writes none of them: `/map/index.json`, `/map/first.json`, the files of points, `/map/lines/<name>.json`, `/assets/atlas.js`, `/assets/basemap.js`, `/assets/atlas.css` and `/assets/vendor/`.
- The outline `schema/geo/units-1.json`, the keys `units` and `pairs` of `ingest/maps.json` (D-02) and `docs/work-orders/names.md` (D-04) are there and stay as they are.
- **Files that this order writes:** the other keys of `ingest/maps.json`; `derived/tiles/tiles.json`, in git, at this exact path; `derived/geo/overlays/`, when step 4 has a source; `site/static/map-sudan.svg`; `schema/geo/water.json`; `site/templates/map.ts`, the page, moved out of `site/templates/tools.ts`; `site/scripts/map-address.js`; the sheet of the page in `site/styles/`; `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; `geop` in `ingest/selected/first.json` and what the import makes of it; `ingest/reports/private-lists.json`. `site/scripts/map.js` goes, and `search/map.json` is written no more.

## Steps

1. Branch `wo/D-60-maps` from `main`. Count the harvest for the map's sources. This order has a work folder of its own, because the archives stay in it until the founder has taken them; the copy of the extract lies on the Mac's own disk:

   ```sh
   export MUSEUM_WORK=/Volumes/country-build/work/maps/sudan
   mkdir -p "$MUSEUM_WORK" /Volumes/country-build/work/maps/osm
   cp /Volumes/LaCie/country-museums/osm/extracts/sudan.osm.pbf /Volumes/country-build/work/maps/osm/
   cd /Volumes/country-build/work/maps/osm && grep ' sudan.osm.pbf$' /Volumes/LaCie/country-museums/osm/extracts/SHA256SUMS | shasum -a 256 -c -
   ```

   The last line says “OK”. The copy is deleted when the archives are accepted.
2. **The frame.** `map.frame` of `museum.json` reaches 3° north, because the museum tells the south to 9 July 2011: look that it is `[21.5, 3, 39, 23.5]`, and that Juba, Torit and Yambio lie inside. This order does not change it; another number is a question.
3. Add to `ingest/maps.json`, as `contracts/maps.md`, section 9, says; an unknown key stops the tools:

   | Key | Value |
   |---|---|
   | `frame` | that of `museum.json` |
   | `zooms` | `[4, 12]` |
   | `detail_tiles` | 6000 |
   | `osm` | `{ "path": "/Volumes/country-build/work/maps/osm/sudan.osm.pbf", "sha256": "<its line in SHA256SUMS>", "planet": "2026-12-21" }` |
   | `overlays` | as step 4 says |
   | `notes` | the three sentences of step 4, plain text, in their order: the first is the museum's sentence on borders, and the build stops without it |
   | `no_points` | `["kind:arsenal", "kind:prison"]`: places of weapons and of detention. A camp or a base has no kind of its own: step 9 leaves it out |

   `units` and `pairs` stand there from D-02.
4. **No border is drawn,** not in the tiles, not in the still map and not in the small drawing of a record page. The outlines of the states join a place to its state and are not drawn. Under every map stand these sentences as text, always visible, with and without scripts; the first takes the place of today's `map.lines`, and the other two are those of D-66:
   - “This map draws no border. It shows the land from 3° to 23.5° north. South Sudan became independent on 9 July 2011: this museum tells the history of its land to that day and no further.”
   - “The Hala'ib Triangle, which Egypt administers and Sudan claims.”
   - “Abyei, whose final status has not been agreed.”

   **The line of 9 July 2011 is an overlay, off at first.** It is one row of `overlays`: `name` `line-2011`, the name of its file; `label` “The line between Sudan and South Sudan, 9 July 2011”, the words for the visitor; `date` 2011; `frame` “05-editorial-frames.md, section 2, The separation of South Sudan in 2011; Abyei”, in exactly this form, because the tools read the section and the row and stop when one is not there; `asked_in` “2.30”; `note` “Abyei, whose final status has not been agreed.”, and `from`, a file of the harvest whose licence is open and whose year is known. **It never comes from OpenStreetMap,** and also not from a geoBoundaries file that names OpenStreetMap as its source: the tools stop at such a file. It ends on both sides of Abyei. `build-geo.py` writes `derived/geo/overlays/line-2011.json` with `source`, `licence`, `credit`, `date`, `note`, `frame` and `lines`, at most 500,000 bytes. The visitor turns it on, and its source and date stand beside it. Without such a file `overlays` stays empty, and the map is whole without it. **Hala'ib, Bir Tawil, Abyei and al-Fashaga** get no line, also not as an overlay: their notes stand under the map, and the pages of D-51 tell the lines in words.

4a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `halaib` | “The Hala'ib Triangle and Bir Tawil; al-Fashaga” | 0 |
     | `abyei` | “The separation of South Sudan in 2011; Abyei” | 0 |

   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   On 27 December 2026 the harvest has no such scan; the notes stand ready for the maps that come later. A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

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

   `build-geo.py` writes `schema/geo/water.json` and the overlay; `schema/geo/units-1.json` must come out unchanged. `build-locator.py` writes the still map `site/static/map-sudan.svg`, coast, rivers and the frame, at most 40,000 bytes: the slice's net of degrees is no still map and goes. `derived/tiles/tiles.json` holds the credit and exactly two archives, one `light-` and one `dark-`. `$MUSEUM_WORK/report.json` has the tiles and bytes by zoom, the credit line and the writes of an upload: compare them with “R2 writes are shared” of the runbook.
7. **The archives are not in git and nobody uploads them.** The two `.pmtiles` stay in `/Volumes/country-build/work/maps/sudan/tiles/`. After the merge run `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/sudan/tiles`: it compares them with the list and prints the commands for the founder, with the names filled in. It uploads nothing. Its output goes into the hand-back, whole. The founder attaches the two files to the release `media-packs` and starts Media and the deploy (`contracts/maps.md`, section 6b). `--check` instead of `--from` only reads, and says whether the public release holds both.
8. **Only a sure position is a point.** The kit takes places and monuments that have a page, whose `geop` is `exact` and which have none of the flags `rough-position`, `doubtful-position` and `snapped`. A record without `geop` is no point. The slice's hand-made records have a point without `geop` (five on 26 December 2026, in `ingest/selected/first.json`): open the source of each point, write `exact` when it gives the site or the town itself, else `approx` with the flag `rough-position`, and import. A place that is not sure stands in the lists alone: **the moving map draws no open ring** and no other sign for it.
9. **The page.** `site/templates/map.ts` calls `mapPart(ctx, options)` of the kit, `site/kit/atlas.ts`, and prints the blocks of section 2.30 in their order. `part` goes into `<main>`, `scripts` to the end of `<body>`, `styles` into the `styles` of `head()`. The options:

   | Option | Value |
   |---|---|
   | `still` | `site/static/map-sudan.svg` with a text for people who do not see it: what the land looks like and how far it reaches |
   | `lists` | block 4 of section 2.30, whole: for each direction its heading with the id `direction-north` and so on, its small drawing, its best-known places as links, and “All <n>”; the places whose position is not sure stand here too |
   | `groups` | the five directions, `{ id, label }`, clockwise from the north: `north`, `east`, `between-the-niles`, `south`, `west` |
   | `cut` | a function of the record: `null` for a state, for a record without a direction, and for a camp, a base, a front line or a closed military place, known by its label or its `desc`. Else `{ file, group, step, rank }`: `group` is its direction; `step` is 1, 2 or 3 for the importance 1, 2 and all others; `rank` is 0 to 99, higher for the higher importance; `file` is `<direction>-<step>`, for example `west-3` |
   | `address` | `map-address.js`, a file of `site/scripts/` that exports `readAddress(hash, index)`: `direction-west` gives `{ group: "west" }`, anything else `null` |

   The points of step 1 of all directions stand in `first.json`, whatever `file` says; step 2 is seen from zoom 8 and step 3 from zoom 11. **No file is above 100,000 bytes,** which is about 1,000 places: the kit stops and names the file. Then `cut` divides it further, by the first letters of the id (`west-3-a-k`, `west-3-l-z`), and fewer places get step 1 when it is `first`. The template needs no second way for a museum without archives: then `part` holds the still map, the lists and the notes.

   **The ring.** Section 2.30 names two choices, direction and ring. The kit has one row of switches, the groups. Build the choice of the direction; the ring of a place stands in the lists. Write one row into `docs/work-orders/QUESTIONS.md` for the second choice.
10. **The address of a view** is `#<zoom>/<lat>/<lon>`, for example `#8/15.6000/32.5000`, and the kit writes it after the visitor has moved the map. `#direction-west` is the anchor of a list and switches the other directions off. No link and no text of the museum has a `?` in the address of the map: it would reach the server. Look through the links to `/map/` in `site/` and `content/`.
11. **The words** in `site/strings/en.json`, each in the museum's own voice: `map.label`, `map.wait`, `map.off`, `map.part-off`, `map.count`, `map.count-most`, `map.none`, `map.groups`, `map.lines`, `map.list`, `map.to-list`, `map.close`, `map.credit`, `map.in`, `map.out`, `map.north`, `map.south`, `map.west`, `map.east`, `map.whole`. The engine's file has the places for numbers in each. **Two of today's change their meaning:** `map.lines` is now the name of the switches for lines, and `map.list` the name of the list of what is in the view; the heading of block 4 gets a key of its own, `map.places`. These go with the old script: `map.direction`, `map.ring`, `map.allDirections`, `map.allRings`, `map.before`, `map.many`, `map.one`, `map.manyAll`, `map.oneAll`, `map.failed`; `node .engine/bin/museum.ts check` names a string that is used and missing.
12. **The look.** The museum's sheet gives `.map-part` four custom properties: `--map-text`, `--map-face`, `--map-size`, 12 px or more, and `--map-room`, the height of the map. The colours of the points come from `site/map-styles.json` and stand in no sheet. The whole credit line and the notes stand under the map; the page has a link to `/assets/vendor/licences.txt`, the licences of the map's programs. The small drawing on a record page shows rivers, coast and one point.
13. **The states of the page.** The entry of the map in `scripted` of `site/check-pages.json` becomes this, and the family `map` stays:

   ```json
   { "fills": "map", "page": "/map/#8/15.6000/32.5000", "service": "map", "ready": "#map-part[data-answered]", "region": "#map-part", "empty": "/map/#9/20.3000/27.2000" }
   ```

   The second address is a view of the desert that holds no place; if a place of this museum lies there, take another empty view inside the frame. The browser check looks at four states with made-up archives: the places are there, the view holds none, the map did not load, the land did not load.
14. **What the museum promises,** in `site/promises.json`: `"atlas": false` becomes `"atlas": { "page": "/map/", "index": "/map/index.json" }`, with exactly these two keys; the line `"/search/map.json"` goes out of `search`, because nothing writes that file any more; `about` loses “It has no tiles (its map is drawn from one small file of the build)”. The check `map` fails when only one of `derived/tiles/tiles.json` and `atlas` is there. With `"atlas": false` nobody would ask whether the map loads.
15. Look at `/map/`, a place, a road and a direction with the real archives, by `node .engine/bin/museum.ts serve --tiles /Volumes/country-build/work/maps/sudan/tiles`, at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/D-60-looks.md` (page, width, theme, scripts, the notes are seen, and last what was found).
16. **The second reader** looks at `/map/` with the real archives. First the ways to use it, five rows in `docs/work-orders/proof/D-60-ways.md` (way, what was done, and last “right” or the fault):

   | Way | Right means |
   |---|---|
   | keyboard alone | the map, the seven buttons, the switches, the card and the list are reached in the order of the page; arrows, + and − move the map; Escape closes the card; the focus is always seen |
   | screen reader | the name of the map, the status after each move, and the list of what is in the view are read; each place is a link |
   | two fingers, on a phone or its simulator | two fingers move and zoom the map; one finger scrolls the page over it |
   | without scripts | the still map, the notes and the whole lists; no button and no empty box |
   | without the archives | the still map stays, `map.off` is read, and no error stands in the console |

   Then the zooms 6, 9 and 12, in both themes, at four places, one row for each of the 24 looks in `docs/work-orders/proof/D-60-reader.md` (place, zoom, theme, and last “right” or the fault):

   | What | Place |
   |---|---|
   | a great river | Khartoum, where the two Niles meet |
   | a mountain | Jebel Marra |
   | a town | Malakal, by the wetland of the south |
   | a disputed place | the Hala'ib Triangle |

   Right means: no line of a border, no name in the picture of the land, no seam between two tiles.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No camp, base, front line or closed military place gets a point, and no map of the war since 2023 is made.
- Old maps are objects, not layers: `overlays` holds the line of step 4 and nothing else.
- The five directions have one weight and one ground.
- Nothing of the map is asked of another host.
- The museum writes no script for the moving map but `map-address.js`. What the kit does not do is a row for `engine`.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `npm run check:built` or the browser asks another host for a part of the map;
- the scripts of the page are above 75,000 bytes compressed: the check `map` says it, and the museum's own part is `map-address.js` alone;
- two sources draw the line of 2011 differently at a place that the two notes do not cover;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask.

## Done when

| Command | Result |
|---|---|
| `ls -l site/static/map-sudan.svg` | at most 40,000 bytes |
| `git ls-files derived/tiles site/map-styles.json`, and `git diff --stat main -- site/map-styles.json schema/geo/units-1.json` | `derived/tiles/tiles.json` and `site/map-styles.json`, no `.pmtiles`; and nothing |
| `python3 -I docs/work-orders/proof.py lies D-60` | five pairs, all right |
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 2 or more: the notes on printed maps are read, and no row has a fault |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']),json.load(open('museum.json'))['map']['frame'])"` | 18 [21.5, 3, 39, 23.5] |
| `grep -l OpenStreetMap derived/geo/overlays/*.json`, when an overlay is there | prints nothing |
| `python3 -I -c "import json;p=json.load(open('site/promises.json'));print(p['atlas'],'/search/map.json' in p['search'])"` | {'page': '/map/', 'index': '/map/index.json'} False |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| `node .engine/bin/museum.ts check:built map weight fills` | passes, and `map` prints the compressed bytes of the scripts: at most 75,000 |
| `find dist/map -name "*.json" -size +100000c`; `ls dist/search/map.json dist/assets/map.js` | prints nothing; neither file is there |
| `grep -rn '/map/?' site content` | prints nothing |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more |
| `grep -c -e 'which Egypt administers and Sudan claims' -e 'whose final status has not been agreed' dist/map/index.html` | 1 or more, and both sentences are read on the page |
| `grep -c 'This map draws no border' dist/map/index.html` | 1 or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-60-looks.md 48` | 0 open: in both themes the map shows the land, the points, the sentences on borders and the credit, and the page is complete without scripts |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-60-ways.md 5` | 0 open, all right |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-60-reader.md 24` | 0 open, all right |
| after the merge: `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/sudan/tiles` | the files agree with the list, and the commands for the founder are printed |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait; the number of points, and of the places left out by each reason; the whole output of `release-tiles.mjs`, for the founder.
