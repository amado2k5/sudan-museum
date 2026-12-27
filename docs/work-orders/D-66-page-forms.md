# D-66 · The forms of pages that the slice lacks

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-01 |
| May run beside | every order of groups A and B but D-63 and D-64, which write the same templates: whoever merges second merges `main` first |
| Model | Opus |
| Size | six forms, counted from the information architecture against the slice's templates (the table of “Steps”) |
| Second reader | yes: a fresh reader compares each form with its section, word for word |

## Goal

The painful pages have their quiet dress before the first of them is written, a ring says which other ring stood beside it, a direction opens from its chief place, and the notes on disputed land stand where a visitor needs them.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3 to 2.7, 2.24, 2.25 and 2.30; `docs/engineering/04-design-system.md`; `docs/engineering/02-journeys.md`, section 4.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 4.
- The engine's `site/kit/frames.ts`: `quietNotice` and `tensionView`.

## Inputs

- The slice's `site/templates/record.ts` (`framed`), `site/templates/rings.ts`, `site/templates/landings.ts`, `site/templates/shell.ts`, `site/templates/tools.ts`, `site/styles/`, `site/strings/en.json`, `site/check-pages.json`.
- `schema/rings.json` (key `beside`) and `schema/areas.json` (key `chief`), both of D-01.
- **Example:** the page `/event/baqt-and-church-of-old-dongola/`, which is type 25 and keeps its dress.
- **Test data:** no page of the kinds A, B or C exists yet. Build the quiet form with a page on a branch of your own that is never merged: `state/makuria` with a frame of the kind A, only to look at. Record class: none is changed in `main`.

## Steps

1. Branch `wo/D-66-page-forms` from `main`.
2. **Make the six forms:**

   | Form | Section | What it does |
   |---|---|---|
   | The quiet dress | 2.24 | For a frame of the kind A, B or C, and for `mahdi-and-mahdist-state` and `laws-of-1983`: their rows say “F and A”, their record carries F, and section 2.24 gives the quiet dress to a kind A also beside another kind. The template holds these two frames in a list of its own. `data-tone="quiet"` on `<body>`; no band, plum, arc, rim, coil, motion, picture as decoration or three ways; links underlined; the notice “A quiet page.”; the way out “A calmer page: <direction>”. For D to G the usual dress stays, although `quietNotice` answers for every framed page |
   | The own account first | 2.25 | For the kind D: “What the sources agree on” with plain facts that nobody disputes, then the community's own account as the first of the accounts and the academic account beside it, in two equal columns from 1024 pixels |
   | Rings at one time | 2.3, block 2 | From `beside`: “At the same time, in another direction: <ring>.”, with a link |
   | The chief place | 2.5 and 2.6 | From `chief`: “Begin at <chief place>”, a link when the place has a page, else its name |
   | The notes on land | 2.30 | The two sentences on `/map/`, with and without scripts, on `/toward/east/` and `/toward/south/`, and on every record that lies there; for the south in the ring of the Republic, on `/toward/south/`, and on each people and place of today's South Sudan the sentence on 9 July 2011 |
   | “Its page is not written yet.” | 2.7 | On `/people/`, behind the name of a people or a faith whose record has no read page: the name stands without a link |

3. Every sentence stands in `site/strings/en.json`, letter by letter as its section has it.
4. A place knows that it lies in a disputed land by a list in `schema/areas.json`, key `notes`: rows `{ "sentence", "places": [ids] }`. Write the rows for the triangle and Abyei with the ids that D-02 will make; a row without a record prints nothing.
5. Add the addresses that prove each form to `site/check-pages.json`, as far as they exist. D-50a adds the first real quiet page.
6. Look at the test page and at `/toward/south/` at 390, 768 and 1440 pixels, in both themes, with a keyboard and without scripts. Take the test frame out again.
7. The second reader compares each form with its section, one row each in `docs/work-orders/proof/D-66-forms.md`: form, section, the words of the section, the words of the page, and last “the same” or the repair.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A form is made in the museum's theme. The engine is not changed: a form that needs a change there is a line of the pull request and a row for `engine` in `docs/work-orders/QUESTIONS.md`.
- The quiet dress is no mourning dress: no black page, no symbol, no candle.
- No sentence on land is shortened, moved into a tooltip or hidden behind a click.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the built check of the engine refuses the quiet form for a reason that section 2.24 does not name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-66-forms.md 6` | 6 rows, 0 open |
| `grep -c 'which Egypt administers and Sudan claims' dist/map/index.html dist/toward/east/index.html` | 1 or more in each |
| `grep -c 'became independent on 9 July 2011' dist/toward/south/index.html dist/ring/republic/south/index.html dist/map/index.html` | 1 or more in each |
| `grep -c 'At the same time, in another direction' dist/ring/sultanates/index.html dist/ring/mahdist-state/index.html` | 1 or more in each |
| `grep -c 'Begin at' dist/toward/*/index.html` | 1 or more in each of the five |
| `git diff main --stat -- schema/perspectives.json content data` | empty: the test page is gone |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the quiet form at 390 and 1440 pixels in both themes.
