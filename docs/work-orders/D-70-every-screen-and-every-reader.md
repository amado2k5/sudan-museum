# D-70 · Every screen and every reader

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | all of group B: D-10 to D-19d, D-20 to D-24, D-30a to D-30d, D-31, D-40 to D-40c, D-50a to D-55, D-60 to D-66 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | seven screens by two themes by 36 pages: 504 looks, and the whole site by `check:browser` |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school projector, with a keyboard, by a screen reader, on a slow line, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, section 5; `docs/engineering/04-design-system.md`; `docs/engineering/02-journeys.md`, section 3.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build` then `node .engine/bin/museum.ts serve`; `site/check-pages.json`.
- Screens: 390×844, 844×390, 740×360, 768×1024, 1280×720 (a projector), 1440×900, 1920×1080; themes “Straw” and “River night”.
- **Example** of a row of the table of looks: `| /ring/kush-at-meroe/ | 740×360 | River night | the coil covers the first line | repaired in site/styles/ |`.
- Record classes: none is changed. Repairs stand in `site/styles/`, `site/templates/` and `site/strings/en.json`.

## Steps

1. Branch `wo/D-70-every-screen-and-every-reader` from `main`. Choose for each of the 33 page types of the information architecture one real page, and three more: the longest text, the page with the most names, the page with the longest word. Add them to `site/check-pages.json`.
2. Look at each at the seven screens in both themes, one row for each look in `docs/work-orders/proof/D-70-looks.md`: nothing is cut, nothing lies on something else, no line runs beside the screen; Coptic, Greek and Meroitic letters are whole; an Arabic name does not turn its neighbour.
3. With the keyboard alone: skip link, header, field, the rings of the coil, **Round**, **Outward** and **Inward**, the map's list, the theme switch. The focus is always seen.
4. The outline that a screen reader gets: one first heading, headings in order, each foreign string with its language, the coil silent and its words beside it read, each picture with its text.
5. Without scripts: the eight journeys of `docs/engineering/02-journeys.md` can be walked. On a slow line (1.5 megabits, 300 milliseconds): the text stands before the pictures and nothing jumps.
6. With reduced motion, with 200% text, and printed: the page keeps its text and its sources. A quiet page has no motion in any case.
7. On the projector each turn of a small coil fills the screen, and one press of **Outward** shows one turn.
8. Repair in the museum's theme. A fault of the engine gets a line in the pull request and a row for `engine` in `docs/work-orders/QUESTIONS.md`, with the page, the screen and what is seen. No issue is opened in another repository.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A page that waits for an answer, or an order that is held by one, does not hold this order: list it in the pull request, and look at it when it comes.
- A check is never weakened, no page is taken out of `site/check-pages.json`, and no text is shortened to fit.
- A repair of a colour keeps the contrast that the design system states.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of `docs/engineering/decisions.md`.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-70-looks.md 504` | 504 rows (36 pages, 7 screens, 2 themes): page, screen, theme, what is seen, and last “right” or its repair; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-70-journeys.md 8` | the eight journeys without scripts, and last what was repaired; 0 open |
| `npm run check:browser` | passes on all pages of `site/check-pages.json` |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by kind; the rows for `engine`.
