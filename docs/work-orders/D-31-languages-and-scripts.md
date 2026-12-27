# D-31 · Languages and scripts

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-08; D-09 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `museum.json` (`scripts` alone), `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records |
| Size | 17 pages: 12 languages and 5 scripts. 16 are new, and Old Nubian is widened from 90 words. Counted from the concept, section 6 |
| Second reader | no: none of the 17 pages stands under a frame; each text in a script is compared with its source letter by letter by a second run of the writer |

## Goal

A visitor who speaks Nobiin, Beja, Fur, Zaghawa, Dinka or Nuer finds the page of their language: where it is spoken, how it is written, and real words in its own letters. A visitor who asks what the letters on a stone of Meroe are learns what is known and what is not.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.9 and 2.10; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, section 2.
- “A text and its citations”, “Records by hand” and “The shared subjects” of this folder's README; `docs/work-orders/books-by-order.md`.

## Inputs

- **The seventeen files** are those of the table in step 2, each `content/en/topic/<slug>.md`. Other files under `content/en/topic/` belong to other orders and are not counted here.
- Of the languages spoken now (Nobiin, Beja, Fur, Zaghawa, Dinka, Nuer, Arabic) one has a page only when a free text in it is in the harvest on that day; “Masalit language”, “Shilluk language” and “Dongolawi language” follow under the same condition, in an order of their own.
- **Sources:** Griffith, Karanog, the Meroitic Inscriptions, 1911, for the letters and their sounds; Griffith 1913 for Old Nubian and Coptic; Reinisch, Wörterbuch der Beḍauye-Sprache, 1895, for Beja; Reinisch, Die Nuba-Sprache, 1879, for Nobiin; Westermann on Nuer and Shilluk, 1912; the free texts that `ground-work` finds. “The books that these orders name” of this folder's README says how a book is found and cited.
- Record class: `topic`, kinds `language` and `script`. Example: `topic/old-nubian` in `data/topic/selected-first-00.jsonl`, `content/en/topic/old-nubian.md`. The slice has no example of the kind `script`.
- **Files that this order writes:** `ingest/selected/languages.json` and its step `{ "name": "languages", "run": "selected", "stage": "library", "list": "languages" }`; the texts; typefaces in `site/fonts/`; `site/promises.json`, one line; `scripts` of `museum.json`; `ingest/own-manifest.jsonl`.

## Steps

1. Branch `wo/D-31-languages-and-scripts` from `main`. Look in `data/topic/` which of the records are there.
2. **The records.** Where none is there, write it by hand as the table has it, with its names, `written_in` in `facts`, and the `tie` with its source in `x.s.tie`. Without `tie` or an edge to a place a topic gets no page, and no check says so. If the source says a `desc` or a `tie` otherwise, write what the source says.

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | Article | Words |
   |---|---|---|---|---|---|---|
   | `topic/old-nubian` | `language` | Old Nubian | as it stands | the slice has it; this order widens its text and changes no other key of its record | – | 250 to 500 |
   | `topic/greek` | `language` | Greek | A language in which kings and priests of Nubia wrote, beside Old Nubian and Coptic. | “Greek was written in Christian Nubia.” | – | 250 to 500 |
   | `topic/meroitic` | `language` | Meroitic | The language of Kush at Meroe, written in letters of its own. It can be read aloud but is not yet understood. | “Inscriptions of Meroe are in Meroitic.” | “Meroitic language” Q13366 | 250 to 500 |
   | `topic/egyptian-language` | `language` | Egyptian | The language in which the kings of Kush at Napata had their stelae cut. | “The stela of Piye is written in Egyptian.” | “Egyptian language” Q50868 | 250 to 500 |
   | `topic/coptic-language` | `language` | Coptic | The last form of Egyptian, written in Nubia by monks and bishops. | “Coptic was written in Christian Nubia.” | “Coptic language” Q36155 | 250 to 500 |
   | `topic/nobiin` | `language` | Nobiin | A Nubian language of the Nile, spoken in Sudan and in Egypt. | “Nobiin is spoken along the Nile in the north of Sudan.” | “Nobiin language” | 250 to 500 |
   | `topic/beja-language` | `language` | Beja | A language of the Red Sea hills, also called Bidhaawyeet. | “Beja is spoken in the hills by the Red Sea.” | “Beja language” Q33025 | 250 to 500 |
   | `topic/fur-language` | `language` | Fur | A language of Darfur, spoken around Jebel Marra. | “Fur is spoken around Jebel Marra.” | “Fur language” | 250 to 500 |
   | `topic/zaghawa-language` | `language` | Zaghawa | A language of the north of Darfur and of Chad, also called Beria. | “Zaghawa is spoken in the north of Darfur.” | “Zaghawa language” | 250 to 500 |
   | `topic/dinka-language` | `language` | Dinka | A language of the White Nile, also called Thuɔŋjäŋ. | “Dinka is spoken along the White Nile.” | “Dinka language” | 250 to 500 |
   | `topic/nuer-language` | `language` | Nuer | A language of the Sobat and the Bahr el Ghazal, also called Thok Naath. | “Nuer is spoken along the Sobat.” | “Nuer language” | 250 to 500 |
   | `topic/arabic` | `language` | Arabic | The language that most people of Sudan speak today, each region in its own way. | “Arabic is spoken in Sudan.” | “Arabic” Q13955 | 250 to 500 |
   | `topic/egyptian-hieroglyphs` | `script` | Egyptian hieroglyphs | Signs in which the kings of Kush had their stelae and temples written. | “Hieroglyphs stand on the temples of Jebel Barkal.” | “Egyptian hieroglyphs” Q132659 | 200 to 400 |
   | `topic/meroitic-script` | `script` | Meroitic script | Two sets of twenty-three signs for the language of Meroe, one cut in stone and one written fast. | “The letters of Meroe stand on the stones of its graves.” | “Meroitic script” | 200 to 400 |
   | `topic/greek-script` | `script` | Greek letters | The letters on many gravestones of Christian Nubia. | “Gravestones of Nubia have Greek letters.” | – | 200 to 400 |
   | `topic/coptic-script` | `script` | Coptic letters, with those of Old Nubian | Greek letters with signs from Egypt, to which the scribes of Nubia added three more. | “Old Nubian was written in Coptic letters with three more.” | – | 200 to 400 |
   | `topic/arabic-script` | `script` | Arabic script and its hands | The script of the Arabic letters of Qasr Ibrim and of the inscription of 1317 at Dongola. | “The inscription of 1317 at Dongola is in Arabic letters.” | – | 200 to 400 |

   `topic/meroitic`, `topic/old-nubian` and `topic/arabic-script` are ids of the registry. `topic/arabic-script` is at home at islam.museum and carries `own: "im"`: when D-03 brought it, that record stays and gets only its text; else it is written here with that key.
3. **Widen `content/en/topic/old-nubian.md`** from its 90 words (`proof.py words`) to 250 to 500 and to five citations, two sources or more: its sentences stay unless a source corrects them, and the head gets `revised`. What is added: where texts were found, who read them first and when, the three letters, and five to ten words with the page of the dictionary. The page stands under no frame, so no two readers are asked; if `schema/perspectives.json` names it on that day, two fresh readers read it as “A framed page”, step 10, says.
4. **The text of each other language,** 250 to 500 words, five citations: “Where it is spoken” or “Who wrote it”, with a number, its counter and its year; “How it is written”; its first known texts; five to ten words for the things of this museum (house, river, bread, well, book, cow, king), each from a dictionary with its page, in its own letters and in Latin letters. No origin myth, no rank, no “dialect” as a judgment.
5. **Meroitic** says first: “Meroitic can be read aloud but is not yet understood.” Then who found the sounds of the letters (Griffith), from which names, what the few known words are and who proposed them, and which relatives of the language are proposed.
6. **The text of each script,** 200 to 400 words: when and where it is attested in this land, its direction, five letters or signs with their sound, one real line with its reading and its translation, from an inscription or a page that the museum has a source for. For Meroitic and Egyptian signs the letters and the line stand in words and in Latin letters, by step 7.
7. **Typefaces come only from files that are there,** all in `site/fonts/src/`: `gentium-plus-greek-400-normal.woff2` and `gentium-plus-greek-700-normal.woff2` for Greek; `noto-sans-coptic-coptic-400-normal.woff2` for Coptic and Old Nubian; `harmattan-arabic-400-normal.woff2` and `harmattan-arabic-700-normal.woff2` for Arabic letters; `charis-sil-latin-ext-400-normal.woff2`, with its italic and its bold, for the letters of Nobiin, Beja, Fur, Zaghawa, Dinka and Nuer. **There is no file for Meroitic letters and none for Egyptian signs:** those two pages give each sign in words (“an owl”, “a seated man”) and its sound in Latin letters, and print no sign. “Typefaces that are missing” of this folder's README names the two faces for `ground-work`. After the texts `node .engine/bin/museum.ts fonts:subset` keeps only the signs that a page prints. Watch the budget `fonts` of `museum.json`, 256,000 bytes.
8. Compare every string in a script with its source, letter by letter, in a second run after an hour or on another day; one row each in `docs/work-orders/proof/D-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
9. Build; look at every page at 390 and 1440 pixels: no letter is cut, no box stands for a letter.
10. **What the museum promises.** With the first page of this family in `dist/`, `site/promises.json` gets the line `"topic": "/topic/"` in `families`; if another order has written it, it stays as it is (“Files that several orders write”).

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No word, letter or translation comes from memory. A word without a dictionary's page is left out.
- A Bible of a mission society is a specimen of a language and a script: say who printed it and why.
- An older book writes a language by another alphabet than its writers use today: give both, each with its source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a letter that a source prints;
- a free data set names no source for its words;
- a text cannot reach the least number of words from opened sources: the number stays, and the page waits.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json,glob;have={json.loads(l)['id'] for f in glob.glob('data/topic/*.jsonl') for l in open(f)};want='old-nubian greek meroitic egyptian-language coptic-language nobiin beja-language fur-language zaghawa-language dinka-language nuer-language arabic egyptian-hieroglyphs meroitic-script greek-script coptic-script arabic-script'.split();print(sum('topic/'+s in have for s in want),[s for s in want if 'topic/'+s not in have])"` | 17 and an empty list, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py words 250-500 $(for s in old-nubian greek meroitic egyptian-language coptic-language nobiin beja-language fur-language zaghawa-language dinka-language nuer-language arabic; do ls content/en/topic/$s.md; done)` | 12 files, none OUTSIDE; a language that waits for a free text has its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py words 200-400 $(for s in egyptian-hieroglyphs meroitic-script greek-script coptic-script arabic-script; do ls content/en/topic/$s.md; done)` | 5 files, none OUTSIDE |
| `python3 -I docs/work-orders/proof.py cited 5/2 content/en/topic/old-nubian.md` | 5 citations or more, 2 sources or more |
| `for s in old-nubian greek meroitic egyptian-language coptic-language nobiin beja-language fur-language zaghawa-language dinka-language nuer-language arabic; do if ! test -f dist/language/$s/index.html; then echo $s; fi; done; for s in egyptian-hieroglyphs meroitic-script greek-script coptic-script arabic-script; do if ! test -f dist/topic/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `node .engine/bin/museum.ts check:built fonts` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-31-strings.md 50` | 0 open: each string has its source with a page and both comparisons |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of languages and scripts with words, sources, face; what waits for a free text.
