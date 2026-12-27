# D-55 · The gold of Queen Amanishakheto; the finds of Kerma; the wall paintings of Faras; human remains

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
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

- **Sources, by whose account they carry:** **Core, the holders' statements:** the pages of the Egyptian Museum of Berlin and of the State Museum of Egyptian Art in Munich on the gold; of the Museum of Fine Arts in Boston on Kerma; of the National Museum in Warsaw on Faras; of the National Museum in Khartoum as others print them, said so; each with the day on which it was read. Ferlini's own report of 1837 and 1838 in a free edition. The laws on antiquities of 1905, 1952 and 1999, for the division of finds. **Scholars:** Reisner 1923; Michałowski, read and cited; the open studies that `books-by-order.md` lists. **Sudan:** statements of the National Corporation for Antiquities and Museums, with their date. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/the-gold-of-amanishakheto-kerma-faras-and-remains.json` with the step `{ "name": "the-gold-of-amanishakheto-kerma-faras-and-remains", "run": "selected", "stage": "library", "list": "the-gold-of-amanishakheto-kerma-faras-and-remains" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself.

## Steps

1. Branch `wo/D-55-the-gold-of-amanishakheto-kerma-faras-and-remains` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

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

   **The frame on the record.** A record by hand carries `x.frame` itself. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | UNESCO's reports on the campaign for the monuments of Nubia, with the work at Faras from 1961 to 1964 | how the finds of Faras were divided between Warsaw and Khartoum | tells the division from the holder in Warsaw and from open studies, with the year of the law; the number of paintings stands with who counted |
   | UNESCO's statements on the museums of Sudan since 2023 | which things of Kerma and Faras in Khartoum are lost | says in one dated line that the museum in Khartoum was looted, with the link to the page of D-52, and that the museum does not know which things are lost |

6. For every account of a row that has no source of its holder, do what “A framed page”, step 4, says: one gap may stand under its label with its one sentence, and a page with two gaps waits. Ask `ground-work` once for the sources that are missing. The other pages of the order are merged without a page that waits.
7. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- “Giuseppe Ferlini broke open the pyramid in 1834” stands to the letter. That people held as slaves worked for him is told when his report says it.
- “Gift” is what a holder may write, in quotation; the museum writes “divided under the law of <year>”, with the year from the law.
- The finds of Faras were removed before the flood: the village and the church under the lake are told with them.
- **No picture of human remains, ever** (decision D10). A wall painting needs the two looks of D-06.
- What happened to the National Museum since April 2023 belongs to D-52: one dated line and the link.
- Nobody writes to a holder: question 3 of the README.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- Sudan has published no position on a thing and the page would have one account: it is not published, and the question names the source that is missing;
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='topic/the-gold-of-queen-amanishakheto topic/the-finds-of-kerma topic/the-wall-paintings-of-faras topic/human-remains-in-this-museum tension/whose-is-the-gold-of-amanishakheto'.split();print(sum(x in d for x in want))"` | 5: 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-gold-of-queen-amanishakheto.md content/en/topic/the-finds-of-kerma.md content/en/topic/the-wall-paintings-of-faras.md content/en/topic/human-remains-in-this-museum.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-55-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every museum that the cited sources name as a holder of the gold stands on the page, and if one part is lost, that stands there too. |
| `for p in topic/the-gold-of-queen-amanishakheto topic/the-finds-of-kerma topic/the-wall-paintings-of-faras topic/human-remains-in-this-museum; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
