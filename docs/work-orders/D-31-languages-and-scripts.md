# D-31 · Languages and scripts

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-08; D-09 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `museum.json` (`scripts` alone), `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records |
| Size | 12 languages and 5 scripts: 16 new pages, because Old Nubian is done. Counted from the concept, section 6 |
| Second reader | no; each text in a script is compared with its source letter by letter by a second run of the writer |

## Goal

A visitor who speaks Nobiin, Beja, Fur, Zaghawa, Dinka or Nuer finds the page of their language: where it is spoken, how it is written, and real words in its own letters. A visitor who asks what the letters on a stone of Meroe are learns what is known and what is not.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.9 and 2.10; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, section 2.
- “A text and its citations” and “Records by hand” of this folder's README; `docs/work-orders/books-by-order.md`.

## Inputs

- **Languages:** Old Nubian (done in the slice), Greek, and “Meroitic language” Q13366, “Egyptian language” Q50868, “Coptic language” Q36155, “Nobiin language”, “Beja language” Q33025, “Fur language”, “Zaghawa language”, “Dinka language”, “Nuer language”, “Arabic” Q13955. Of the languages spoken now one has a page only when a free text in it is in the harvest on that day; “Masalit language”, “Shilluk language” and “Dongolawi language” follow under the same condition.
- **Scripts:** “Egyptian hieroglyphs” Q132659; “Meroitic script” in its two forms; Greek; Coptic with the letters of Old Nubian; Arabic. `topic/meroitic`, `topic/old-nubian` and `topic/arabic-script` are ids of the registry and stay as they are.
- **Sources:** Griffith, Karanog, the Meroitic Inscriptions, 1911, for the letters and their sounds; Griffith 1913 for Old Nubian and Coptic; Reinisch, Wörterbuch der Beḍauye-Sprache, 1895, for Beja; Reinisch, Die Nuba-Sprache, 1879, for Nobiin; Westermann on Nuer and Shilluk, 1912; the free texts that `ground-work` finds. “The books that these orders name” of this folder's README says how a book is found and cited.
- Record class: `topic`, kinds `language` and `script`. Example: `topic/old-nubian` in `data/topic/selected-first-00.jsonl`, `content/en/topic/old-nubian.md`. The slice has no example of the kind `script`.
- **Files that this order writes:** `ingest/selected/languages.json` and its step; `content/en/topic/<slug>.md`; typefaces in `site/fonts/`; `scripts` of `museum.json`; `ingest/own-manifest.jsonl`.

## Steps

1. Branch `wo/D-31-languages-and-scripts` from `main`. Write the records by hand where D-04 made none: label, names, `written_in`, and **`tie`** with its source in `x.s.tie`: “Inscriptions of Meroe are in Meroitic.”; “Beja is spoken in the hills by the Red Sea.” Without `tie` or an edge to a place a topic gets no page, and no check says so.
2. **The text of each language,** 250 to 500 words, five citations: “Where it is spoken” or “Who wrote it”, with a number, its counter and its year; “How it is written”; its first known texts; five to ten words for the things of this museum (house, river, bread, well, book, cow, king), each from a dictionary with its page, in its own letters and in Latin letters. No origin myth, no rank, no “dialect” as a judgment.
3. **Meroitic** says first: “Meroitic can be read aloud but is not yet understood.” Then who found the sounds of the letters (Griffith), from which names, what the few known words are and who proposed them, and which relatives of the language are proposed.
4. **The text of each script,** 200 to 400 words: when and where it is attested in this land, its direction, five letters or signs with their sound, one real line with its reading and its translation, from an inscription or a page that the museum has a source for.
5. **Typefaces** as the design says. **Greek stands in Gentium Plus,** as the slice has it, although section 2.1 of the design system names Charis SIL: the package of Charis SIL has no Greek. Meroitic letters and Egyptian signs need a face with their blocks (Noto Sans Meroitic, Noto Sans Egyptian Hieroglyphs), with its licence file; `node .engine/bin/museum.ts fonts:subset` keeps only the signs that a page prints. Watch the budget `fonts` of `museum.json`, 256,000 bytes.
6. Compare every string in a script with its source, letter by letter, in a second run after an hour or on another day; one row each in `docs/work-orders/proof/D-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
7. Build; look at every page at 390 and 1440 pixels: no letter is cut, no box stands for a letter.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No word, letter or translation comes from memory. A word without a dictionary's page is left out.
- A Bible of a mission society is a specimen of a language and a script: say who printed it and why.
- An older book writes a language by another alphabet than its writers use today: give both, each with its source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a letter that a source prints;
- a free data set names no source for its words.

## Done when

| Command | Result |
|---|---|
| `grep -c '"kind":"language"' data/topic/*.jsonl` and the same for `script` | at least 12 and 5, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `for s in old-nubian greek meroitic egyptian-language coptic-language nobiin beja-language fur-language zaghawa-language dinka-language nuer-language arabic; do if ! test -f dist/language/$s/index.html; then echo $s; fi; done; for s in egyptian-hieroglyphs meroitic-script greek-script coptic-script arabic-script; do if ! test -f dist/topic/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. Where D-04 made the record, use its id |
| `python3 -I docs/work-orders/proof.py words content/en/topic/*.md` | 17 texts with Old Nubian, or fewer with the reason for each; a language 250 to 500 words, a script 200 to 400 |
| `node .engine/bin/museum.ts check fonts` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-31-strings.md 50` | 0 open: each string has its source with a page and both comparisons |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of languages and scripts with words, sources, face; what waits for a free text.
