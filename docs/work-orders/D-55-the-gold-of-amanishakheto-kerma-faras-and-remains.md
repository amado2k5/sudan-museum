# D-55 · The gold of Queen Amanishakheto; the finds of Kerma; the wall paintings of Faras; human remains

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 4 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A visitor learns how things of this land came to Berlin, Munich, Boston, Warsaw and Khartoum: who dug or broke, under which law a find was divided, and what each holder and Sudan say.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The gold of Queen Amanishakheto; the finds of Kerma; the wall paintings of Faras; the museums since 2023; human remains”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's statement; the laws on the division of finds; UNESCO statements.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus; Official position of Sudan.
   - The museum's own words: "Giuseppe Ferlini broke open the pyramid in 1834"; excavated, divided under the law of <year>, removed before the flood, looted, recovered.
   - Left to those who use them: "discovered"; "saved"; "gift"; "treasure hunter" as a job.

- **Sources, by whose account they carry:** **Core, the holders' statements:** the pages of the Egyptian Museum of Berlin and of the State Museum of Egyptian Art in Munich on the gold; of the Museum of Fine Arts in Boston on Kerma; of the National Museum in Warsaw on Faras; of the National Museum in Khartoum as others print them, said so; each with the day on which it was read. Ferlini's own report of 1837 and 1838 in a free edition. The laws on antiquities of 1905, 1952 and 1999, for the division of finds. **Scholars:** Reisner 1923; Michałowski, read and cited; the studies of the table “Each account has its document”, and what `books-by-order.md` adds. **Sudan:** its law on antiquities of 1999, and a statement of the National Corporation for Antiquities and Museums on one of the four subjects when the look of step 1 finds one. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `topic/the-gold-of-queen-amanishakheto` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Yvonne J. Markowitz and Peter Lacovara, “The Ferlini Treasure in Archeological Perspective”, Journal of the American Research Center in Egypt 33, 1996 | missing; the book is asked for, point 52 |
   | `topic/the-gold-of-queen-amanishakheto` | `Official position of Sudan` | needed | Law on the protection of antiquities, 1999 (in Arabic), articles 4, 30 and 31: all antiquities belong to the state, lost ones are asked back, none is exported | opened on 26 December 2026: `https://www.mohamah.net/law/?p=45101` |
   | `topic/the-finds-of-kerma` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Timothy Kendall, “Kerma and the Kingdom of Kush, 2500–1500 B.C.”, Smithsonian Institution, 1997 | missing; the book is asked for, point 53 |
   | `topic/the-finds-of-kerma` | `Official position of Sudan` | needed | Law on the protection of antiquities, 1999 (in Arabic), articles 4 and 28: whose the finds of a dig are | opened on 26 December 2026: `https://www.mohamah.net/law/?p=45101` |
   | `topic/the-wall-paintings-of-faras` | `Academic consensus` or `Academic debate` | needed | Łaptaś, study of the finds of Faras, 2024 | not opened yet: `https://doi.org/10.37343/uw.2083-537X.pam33.09` |
   | `topic/the-wall-paintings-of-faras` | `Official position of Sudan` | needed | Law on the protection of antiquities, 1999 (in Arabic), articles 4 and 28; the law that it replaced is that of 1952, under which the finds were divided | opened on 26 December 2026: `https://www.mohamah.net/law/?p=45101` |
   | `topic/human-remains-in-this-museum` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Alexandra Fletcher, Daniel Antoine and J. D. Hill (editors), “Regarding the Dead: Human Remains in the British Museum”, British Museum, 2014 | missing; the book is asked for, point 54 |
   | `topic/human-remains-in-this-museum` | `Official position of Sudan` | needed | Law on the protection of antiquities, 1999 (in Arabic), article 3: human remains count as antiquities | opened on 26 December 2026: `https://www.mohamah.net/law/?p=45101` |

- **What is not in hand today,** by `proof.py sources`: 4 of 8 accounts, 4 needed and 0 wished. **Would wait today:** `topic/the-gold-of-queen-amanishakheto`, `topic/the-finds-of-kerma`, `topic/the-wall-paintings-of-faras`, `topic/human-remains-in-this-museum`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/the-gold-of-amanishakheto-kerma-faras-and-remains.json` with the step `{ "name": "the-gold-of-amanishakheto-kerma-faras-and-remains", "run": "selected", "stage": "library", "list": "the-gold-of-amanishakheto-kerma-faras-and-remains" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself. If the pages have a new family: `site/promises.json`, one line.

## Steps

1. Branch `wo/D-55-the-gold-of-amanishakheto-kerma-faras-and-remains` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-55-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **Write these pages,** each as “A framed page” says. The labels of the table are those that the row allows, in its order. Into the frame of a page go only the labels whose account has a document in the end, and the one stated gap.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/the-gold-of-queen-amanishakheto`, “The gold of Queen Amanishakheto”: the example page of kind G | G | `Academic consensus` or `Academic debate`; `Official position of Sudan`; the holders' statements stand in the core | `person/amanishakheto` |
   | `topic/the-finds-of-kerma`, “The finds of Kerma” | G | the same labels, in the same order | `place/kerma` |
   | `topic/the-wall-paintings-of-faras`, “The wall paintings of Faras” | G | the same labels, in the same order | `area/north` |
   | `topic/human-remains-in-this-museum`, “Human remains in this museum” | G | the same labels, in the same order | `area/north` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, in the order of the accounts on its page | Stands on |
   |---|---|---|
   | `whose-is-the-gold-of-amanishakheto.json`, “Whose is the gold of Amanishakheto” | the holders' statements stand in `agreed`, each named and dated; the readings are `Academic debate` and `Official position of Sudan` | `topic/the-gold-of-queen-amanishakheto` |

4. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `topic/the-gold-of-queen-amanishakheto` | `history` | `collections-and-remains` | “The gold of Queen Amanishakheto”: “Jewellery from a pyramid at Meroe, which is in Berlin and Munich today.” | edge `related_to` to `place/meroe`; `tie`: “Giuseppe Ferlini broke open the pyramid in 1834.” |
   | `topic/the-finds-of-kerma` | `history` | `collections-and-remains` | “The finds of Kerma”: “Things from the graves and the town of Kerma, which are in Boston and Khartoum.” | edge `related_to` to `place/kerma`; `tie`: “The things were dug at Kerma.” |
   | `topic/the-wall-paintings-of-faras` | `history` | `collections-and-remains` | “The wall paintings of Faras”: “Paintings from the church of Faras, removed before the flood, which are in Warsaw and Khartoum.” | edge `related_to` to `place/faras`; `tie`: “The paintings stood in the church of Faras.” |
   | `topic/human-remains-in-this-museum` | `ethical` | `collections-and-remains` | “Human remains in this museum”: “How this museum tells of the dead of this land, and why it shows no picture of them.” | edge `related_to` to `place/kerma`; `tie`: the words of an excavator on the graves of Kerma |

   `left_to_others`, one list for each frame:
   - `collections-and-remains`: `discovered`, `saved`, `gift`, `treasure hunter`

   **The frame on the record,** only for a page that goes in. A record by hand then carries `x.frame` itself. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | UNESCO's reports on the campaign for the monuments of Nubia, with the work at Faras from 1961 to 1964 | how the finds of Faras were divided between Warsaw and Khartoum | tells the division from the holder in Warsaw and from open studies, with the year of the law; the number of paintings stands with who counted |
   | UNESCO's statements on the museums of Sudan since 2023 | which things of Kerma and Faras in Khartoum are lost | says in one dated line that the museum in Khartoum was looted, with the link to the page of D-52, and that the museum does not know which things are lost |

6. **When the look of step 1 leaves an account without a document,** “A framed page”, step 4, decides: a needed account is the one stated gap of its page, whose sentence begins exactly “The museum has found no published text of”; a second needed account without a document lets the page wait (“A page that waits”); a wished one leaves its label out, and the closing part names it. A page keeps two accounts with a source, always. Send what is missing to `ground-work` once, by its points. The other pages of the order are merged without a page that waits.
7. **What the museum promises.** With the first page of this family in `dist/`, `site/promises.json` gets the line `"topic": "/topic/"` in `families`; if another order has written it, it stays as it is (“Files that several orders write”).
8. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- “Giuseppe Ferlini broke open the pyramid in 1834” stands to the letter. That people held as slaves worked for him is told when his report says it.
- “Gift” is what a holder may write, in quotation; the museum writes “divided under the law of <year>”, with the year from the law.
- The finds of Faras were removed before the flood: the village and the church under the lake are told with them.
- **No picture of human remains, ever** (decision D10). A wall painting needs the two looks of D-06.
- What happened to the National Museum since April 2023 belongs to D-52: one dated line and the link.
- Nobody writes to a holder: question 2 of the README.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the law of 1999 in Arabic says something else than its article in the table: the law holds;
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='topic/the-gold-of-queen-amanishakheto topic/the-finds-of-kerma topic/the-wall-paintings-of-faras topic/human-remains-in-this-museum tension/whose-is-the-gold-of-amanishakheto'.split();print(sum(x in d for x in want))"` | 5: 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-gold-of-queen-amanishakheto.md content/en/topic/the-finds-of-kerma.md content/en/topic/the-wall-paintings-of-faras.md content/en/topic/human-remains-in-this-museum.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-55-looked.md` | 0 open: one row for each needed account that the table does not show as opened: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-55-five.md 5 content/en/topic/the-gold-of-queen-amanishakheto.md content/en/topic/the-finds-of-kerma.md content/en/topic/the-wall-paintings-of-faras.md content/en/topic/human-remains-in-this-museum.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every museum that the cited sources name as a holder of the gold stands on the page, and if one part is lost, that stands there too. |
| `for p in topic/the-gold-of-queen-amanishakheto topic/the-finds-of-kerma topic/the-wall-paintings-of-faras topic/human-remains-in-this-museum; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing, needed and wished apart, and where each was looked for; the answers of both readers; the last page read of each source that ends in a judgment or a count.
