# D-54a · The kings of Kush who ruled Egypt; the coming of Christianity

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 2 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Two stories that others have often told for Nubia are told from its own stones first: the kings of Kush who also ruled Egypt, and the baptism of three kingdoms.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Kush and Egypt”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: the inscriptions of the kings of Kush; the Egyptian records.
   - Perspectives, in this order: Academic consensus or debate.
   - The museum's own words: "the kings of Kush who also ruled Egypt"; the Kushite names of the kings.
   - Left to those who use them: "black pharaohs"; "Ethiopian dynasty" outside quotation; "Egyptianised" as a judgment.


2. **The row “The coming of Christianity”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: the texts of each tradition, each with its date and distance from the events.
   - Perspectives, in this order: Academic consensus or debate; As each tradition tells it.
   - The museum's own words: "is told", "the chronicle says".
   - Left to those who use them: "myth", "really", "proved".

- **Sources, by whose account they carry:** **Kush:** the stela of Piye, Breasted 1906, volume 4, with the number of each paragraph; the stelae in Budge, Annals of Nubian Kings, 1912; the Assyrian records in a free translation, by the number of the text; Herodotus, book 2, and Manetho as others quote him; open studies of the last thirty years, which `books-by-order.md` lists. **Christianity:** `source/john-of-ephesus-1860`, by book and chapter; Procopius; the inscription of Silko; the open reports on Old Dongola and Faras; `source/history-of-the-patriarchs-evetts`; the texts of Griffith 1913 for the voice of the Nubian Church itself. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | the inscriptions of the kings of Kush; the letters and gravestones of the Nubian Church in Griffith 1913 | yes, for the Nubian Church where the writer belongs to it; Griffith is named |
   | the History of the Patriarchs | yes, for the Coptic tradition |
   | John of Ephesus and Procopius | no: writers from outside Nubia |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `event/kings-of-kush-who-ruled-egypt` | `Academic consensus` | needed | an open study, still to be found (D-09a). Also, when it can be read: László Török, “The Kingdom of Kush: Handbook of the Napatan-Meroitic Civilization”, Brill, 1997 | missing; the book is asked for, point 50 |
   | `event/kings-of-kush-who-ruled-egypt` | `Academic debate` | needed | Bellis and others, on the Kushites, 2019; and Payraudeau 2014, point 51, on the order of the kings | not opened yet: `https://doi.org/10.5508/jhs29552` |
   | `event/the-coming-of-christianity-to-nubia` | `Academic consensus` or `Academic debate` | needed | Martens-Czarnecka, study of the Christian art and faith of Nubia, 2015; and Kobishchanov, 2022 (`https://doi.org/10.15829/2686-973X-2022-113`) | not opened yet: `https://doi.org/10.18778/2084-140X.05.08` |
   | `event/the-coming-of-christianity-to-nubia` | `As Coptic tradition tells it` | wished | The History of the Patriarchs, by volume and page | in the museum: `source/history-of-the-patriarchs-evetts` |
   | `event/the-coming-of-christianity-to-nubia` | `As Nubian Christian tradition tells it` | needed | Griffith, “The Nubian Texts of the Christian Period”, 1913 | not opened yet: a free scan, by D-08 |

- **What is not in hand today,** by `proof.py sources`: 4 of 5 accounts, 4 needed and 0 wished. **Would wait today:** `event/kings-of-kush-who-ruled-egypt`, `event/the-coming-of-christianity-to-nubia`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/kings-of-kush-in-egypt-and-the-coming-of-christianity.json` with the step `{ "name": "kings-of-kush-in-egypt-and-the-coming-of-christianity", "run": "selected", "stage": "library", "list": "kings-of-kush-in-egypt-and-the-coming-of-christianity" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself. If the pages have a new family: `site/promises.json`, one line.

## Steps

1. Branch `wo/D-54a-kings-of-kush-in-egypt-and-the-coming-of-christianity` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-54a-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **Write these pages,** each as “A framed page” says. The labels of the table are those that the row allows, in its order. Into the frame of a page go only the labels whose account has a document in the end, and the one stated gap.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/kings-of-kush-who-ruled-egypt`, “The kings of Kush who ruled Egypt”: the example page of kind E | E, `ancient` | `Academic consensus`; `Academic debate`: the row names no other account, and the engine asks for two labels | `area/north` |
   | `event/the-coming-of-christianity-to-nubia`, “The coming of Christianity to Nubia” | E, `ancient` | `Academic consensus` or `Academic debate`; `As Coptic tradition tells it`; `As Nubian Christian tradition tells it` | `area/north` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, in the order of the accounts on its page | Stands on |
   |---|---|---|
   | `the-kings-of-kush-in-egypt.json`, “The kings of Kush in Egypt: a Kushite or an Egyptian story” | the inscriptions of Kush and the Egyptian records stand in `agreed`, each with its date and its writer; the readings are two views of scholars, each under `Academic debate` and with the scholar named | `event/kings-of-kush-who-ruled-egypt` |

4. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `event/kings-of-kush-who-ruled-egypt` | `event` | `kush-and-egypt` | “The kings of Kush who ruled Egypt”: “Kings of Kush went down the Nile and ruled Egypt too, for a time in the eighth and seventh centuries BCE.” | `start` with “about” and the source of the year; edge `related_to` to `state/kush`; `tie`: “Piye set out from Napata.” |
   | `event/the-coming-of-christianity-to-nubia` | `event` | `coming-of-christianity` | “The coming of Christianity to Nubia”: “The kings of Nobadia, Makuria and Alwa were baptised in the sixth century.” | `start` 543; edge `related_to` to `state/nobadia`; `tie`: “The king of Nobadia was baptised in 543.” |

   `left_to_others`, one list for each frame:
   - `kush-and-egypt`: `black pharaohs`, `Ethiopian dynasty`, `Egyptianised`
   - `coming-of-christianity`: `myth`, `really`, `proved`

   **The frame on the record,** only for a page that goes in. A record by hand then carries `x.frame` itself. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **When the look of step 1 leaves an account without a document,** “A framed page”, step 4, decides: a needed account is the one stated gap of its page, whose sentence begins exactly “The museum has found no published text of”; a second needed account without a document lets the page wait (“A page that waits”); a wished one leaves its label out, and the closing part names it. A page keeps two accounts with a source, always. Send what is missing to `ground-work` once, by its points. The other pages of the order are merged without a page that waits.
6. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- The kings are written with the Kushite names; the names in Manetho are further names.
- What `Academic consensus` says is held by several scholars whom the page names. The debate says on what they differ: the order of Shabaka and Shebitku, and how the kings saw themselves.
- The missions are told as John of Ephesus tells them, and John belonged to one side of the quarrel between the churches: the page says so.
- Skin colour is no subject of the museum's voice. What the Egyptian painters drew is told as what they drew.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only source for a view of the Nubian Church is an Egyptian writer: then the label is not that of the Nubian Church.
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='event/kings-of-kush-who-ruled-egypt event/the-coming-of-christianity-to-nubia tension/the-kings-of-kush-in-egypt'.split();print(sum(x in d for x in want))"` | 3: 2 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/kings-of-kush-who-ruled-egypt.md content/en/event/the-coming-of-christianity-to-nubia.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-54a-looked.md` | 0 open: one row for each needed account that the table does not show as opened: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-54a-five.md 5 content/en/event/kings-of-kush-who-ruled-egypt.md content/en/event/the-coming-of-christianity-to-nubia.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: Manetho is known only through later writers and is given as such. |
| `for p in event/kings-of-kush-who-ruled-egypt event/the-coming-of-christianity-to-nubia; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing, needed and wished apart, and where each was looked for; the answers of both readers; the last page read of each source that ends in a judgment or a count.
