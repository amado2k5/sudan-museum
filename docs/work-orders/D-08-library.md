# D-08 · The library: books, articles, inscriptions

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-01; E-10; E-11; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL |
| May run beside | D-02 to D-07; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: no harvest yet. The slice has 10 sources; the orders of group B name about 50 books and documents |
| Second reader | no |

## Goal

Every book, article and inscription that a page cites has its own page: title, author, year, licence, title page, and what rests on it. A visitor can go to the printed page.

## Read

- The engine's `contracts/library.md` and `contracts/inscriptions.md`: settings in their sections 8.
- `docs/engineering/03-information-architecture.md`, sections 2.19 and 2.22; “The books that these orders name” of this folder's README.

## Inputs

- Manifest sources, when they have lines: `archive-org`, `zenodo` (a record of Zenodo is a source of its own, with the licence, title and authors that its own page prints), `huggingface`, the hosts of articles.
- Record classes: `source`, `work`. Examples: `source/burckhardt-nubia-1819` in `data/source/schema-00.jsonl`; `work/history-of-the-patriarchs-of-alexandria` in `data/work/selected-first-00.jsonl`.
- Not to be touched: the ten sources of the slice.

## Steps

1. Read `HARVEST-STATUS.md`. Count the lines by source.
2. Write `ingest/library.json`: `v` 1; `off` []; `datasets`: the prefixes of the items that are articles; `works` {}. Write `ingest/article-titles.jsonl` with one row for each article: title, authors, journal, year, address, licence, each read on the article's own page.
3. Write `ingest/inscriptions.json`: `v` 1; `off` for every collection without an inscription of this land; `sites`, `holders`, `keep` empty. The inscriptions of the kings of Kush and the Meroitic texts come as books: Breasted 1906, Griffith 1911 and 1912.
4. Add the steps `library` and `inscriptions` after the routes. Plan, import.
5. Write `docs/work-orders/books-by-order.md`: a part `## D-…` for each order from D-10 to D-55 with the sources that serve it, by `source/…` id, and the books of the README that the harvest does not have. The content orders read this list first.
6. For each book that a content order names, look that its title page and its page index are there. What is missing goes into one request to `ground-work`: the item, and the pages that are cited. The papers of the United Nations and UNESCO that the tables of D-50b to D-52 and D-55 name go into the same request, each by its number.
7. Import again, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A source whose title or address the hard block catches has no record and is not cited.
- Read and cite only, no copy of text or picture: `source/khan-arabic-documents-2024` (CC BY-NC); every licence with NC or ND; an Arabic book of 1931 or later; a transcription made by a third party.
- A book that is free in the United States only: no plate and no page is copied before the author's life and 70 years have passed.
- The text of the Qur'an is never typed.
- A report of the UN is cited by its document number and paragraph, as “The papers of the United Nations and UNESCO” of the README says. “CC BY-IGO” without a version is a link only.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in the harvest and another edition would fit;
- two editions of one text give different words for a passage that a page wants.

## Done when

| Command | Result |
|---|---|
| `wc -l data/source/*.jsonl` | 28 or more in `schema-00.jsonl` (another order may have added a row), and in the files of the library one record for each distinct work of the inputs |
| `grep -c '^## D-' docs/work-orders/books-by-order.md` | 34: one part for each of D-10 to D-19d, D-20 to D-24, D-30a to D-31, D-40, D-50a to D-55; a part without a source names the request |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the request to `ground-work`.
