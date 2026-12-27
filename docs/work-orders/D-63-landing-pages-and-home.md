# D-63 · The landing pages and the coil

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-10, D-11, D-12, D-13, D-14, D-15, D-16, D-17, D-18, D-19, D-19a, D-19b, D-19c, D-19d; D-20, D-21, D-22, D-23, D-24; D-66 |
| May run beside | D-50a to D-55, D-61, D-62, D-64 |
| Model | Opus for the words; Sonnet for the templates |
| Size | the first page and the landing pages of sections 2.1, 2.2, 2.5, 2.7 to 2.9 and 2.27, and 70 pages of a ring in a direction (14 rings by 5 directions) |
| Second reader | no; a fresh reader comes in D-71 |

## Goal

The coil and each page behind a header word show the real museum: true numbers, all fourteen rings, five directions as equals, and a way on from everywhere.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1.1 to 2.9, 2.26, 2.27, 3 to 6; `docs/engineering/04-design-system.md`, sections on the coil and the themes; `docs/engineering/02-journeys.md`, section 1.

## Inputs

- The slice's templates `site/templates/landings.ts`, `site/templates/rings.ts`, `site/templates/names.ts`, `site/templates/coil.ts`, `site/museum.ts`, `site/strings/en.json`.
- **Example:** the slice's own first page and landing pages: `npm run build`, then `dist/index.html`, `dist/ring/index.html`, `dist/toward/index.html`.
- The records and texts of groups A and B. Record classes: all; none is changed.
- Not to be touched: a text of another order. A fault in one goes to its order as a line in the pull request.

## Steps

1. Branch `wo/D-63-landing-pages-and-home` from `main`.
2. The coil, section 2.1, with fourteen rings and its blocks in the order written there. A ring that has records is a link, with its years and its number.
3. Rings, Directions, People, Things and Languages, sections 2.2, 2.5 and 2.7 to 2.9, each with its blocks in the order written there. Each number is counted from the data and has its `data-claim`.
4. The five panels of `/toward/` have one size, one line and one ground; each names its chief place from `schema/areas.json`.
5. The 70 pages of a ring in a direction: each exists, also when it holds nothing (section 2.4). Walk **Round** through all five directions of three rings, and **Outward** and **Inward** through all fourteen rings of one direction, without the browser's Back key.
6. The list of the small coils, the lists of all names and the map page with real records.
7. Look at the coil at 390 and 1440 pixels in both themes, with reduced motion and without scripts. Fourteen arcs are told apart by their names and years, and not by colour. Repair in the theme.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The five directions have the same size and weight everywhere, clockwise from the north.
- A page that waits for its readers is named without a link.
- The picture of the first page passed its look and shows no person who is never shown, no remains and no subject of a frame.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a landing page has a block that no record can fill: leave it out as section 2 allows, or ask when section 2 does not say.

## Done when

| Command | Result |
|---|---|
| `npm run check:built` | passes; every `data-claim` equals its count |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-63-blocks.md 8` | one row for each landing page: address, the blocks that its section names, the blocks in the built page in their order, and last “the same” or what was left out by which rule; 0 open |
| `ls -d dist/ring/*/north dist/ring/*/east dist/ring/*/between-the-niles dist/ring/*/south dist/ring/*/west` piped to `wc -l` | 70 |
| `grep -o 'href="/ring/[a-z-]*/"' dist/ring/index.html` piped to `sort -u` and `wc -l`; the same for `dist/index.html` | 14; and the number that section 2.1 names |
| `node .engine/bin/museum.ts private:check --on <today>`, before `npm run check` | the new mark; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the first page at 390 and 1440 pixels in both themes.
