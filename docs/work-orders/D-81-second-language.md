# D-81 · A second language, proved on ten pages

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-63; question 2 of the README |
| May run beside | D-72; D-80 |
| Model | Opus; the reader Opus, and a person who speaks the language if the founder names one |
| Size | 10 pages and the strings of `site/strings/en.json` (285 on 26 December 2026, counted with `grep -c '": "' site/strings/en.json`) |
| Second reader | yes: a reader of that language, with the English page beside it |

## Goal

Ten pages can be read in a second language from end to end: words, direction, typeface, numbers and search. The founder sees what the whole would cost before anybody translates more.

## Read

- `docs/engineering/04-design-system.md`, the typefaces and right-to-left; `docs/engineering/01-concept.md`.
- The engine's `docs/engineering/02-architecture.md`, the part on languages.

## Inputs

- `site/strings/en.json`; ten finished texts.
- The ten pages: the first page; `/place/old-dongola/`; `/ring/kush-at-meroe/`; `/monument/throne-hall-of-dongola/`; `/object/letter-to-the-king-of-dongola/`; `/person/georgios-i/`; `/language/old-nubian/`; `/toward/north/`; `/map/`; `/about/method/`.
- **Example:** `site/strings/en.json` for the strings; the English text of each of the ten pages. No record class is changed. No framed page is among the ten.

## Steps

1. Wait for the answer to question 2. Until then this order does not begin.
2. Branch `wo/D-81-second-language` from `main`. Translate the strings. A sentence of the frames keeps its meaning word by word; the two notes on disputed land and the sentence on 2011 are given as proposals with a literal back-translation in the pull request.
3. Translate the ten texts from the English, sentence by sentence, with the same citations. Names come from the records' names in that language; a name that a record lacks stays in Latin letters. No name is made up.
4. Set direction, typeface and line height by the design; numbers and dates in the form of that language; the Hijri year stays. In a right-to-left language the coil still turns clockwise from the north, and **Outward** and **Inward** keep their sense.
5. Search: 20 questions in the language find the ten pages.
6. The reader reads every page beside the English: what is wrong, stiff or missing. Repair, and read again.
7. Look at the ten pages at the seven screens of D-70 in both themes. Write what a full translation would take: words, pages, strings, readers.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No bulk translation. Not one page more than ten.
- A translation does not soften or sharpen a sentence. The words that a frame leaves to others have their counterpart in the new language: list them.
- The page says that it was translated by an AI model and read by whom.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a word of the museum's own voice has no neutral word in that language.

## Done when

| Command | Result |
|---|---|
| `find dist/<language> -name index.html` piped to `wc -l`, and `grep -L hreflang` over them | 10; and nothing |
| `python3 -I -c "import json;a,b=[json.load(open(f'site/strings/{x}.json')) for x in ('en','<language>')];print(sorted(set(a)-set(b)))"` | `[]` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-81-search.md 20` | 20 questions, the page of each, and last “found”; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-81-reader.md 10` | ten pages, and last the answer; 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the estimate for the whole museum.
