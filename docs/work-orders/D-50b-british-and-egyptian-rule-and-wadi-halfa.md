# D-50b · British and Egyptian rule; the drowning of Wadi Halfa and Nubia in 1964

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 3 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The rule of two states over a third land, the closed districts of the south, and the flooding of Nubia can be read with what was signed and counted in the middle. On the page of its lost towns a Nubian family finds what was lost by name, and its own account beside those of the scholars and the two states.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.24 and 2.30; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “British and Egyptian rule, 1899 to 1955; the separate rule of the south”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The agreement of 1899; ordinances; official reports.
   - Perspectives, in this order: Academic consensus; Official positions of Egypt and the United Kingdom; accounts of north and south.
   - The museum's own words: ruled, closed, separated, joined.
   - Left to those who use them: "condominium" is explained once; "protection".


2. **The row “The drowning of Wadi Halfa and Nubia in 1964”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and D.
   - The agreed core is taken from: The Nile Waters Agreement of 1959; resettlement records; the UNESCO campaign's reports.
   - Perspectives, in this order: Academic consensus; Official positions of Egypt and Sudan; Nubian account.
   - The museum's own words: flooded, moved to Khashm al-Girba, lost.
   - Left to those who use them: "resettled" as the whole story; "saved" for the temples without the villages.


**The order of the Wadi Halfa page, decided on 27 December 2026:** the page is of the kind A, with the order `modern`: the academic view; the official positions of Egypt and of Sudan; the Nubian account. If the document on `main` still puts the Nubian account first, this decision holds. The Nubians' own page is `group/nubians` of D-30a, of the kind D, with their own account first; the two pages link to each other. The page waits for nothing in the engine.

- **Sources, by whose account they carry:** **Core:** the agreement of 19 January 1899; the closed districts ordinance of 1922 and the minutes of the Juba conference of 1947, each in a printed edition; the yearly reports of the governor-general; the Nile Waters Agreement of 8 November 1959, in an open edition (the table of papers names one); the volumes of the campaign for the monuments, as open studies print them; the records of the resettlement, with who counted. **The Nubian account:** the books and pages of Nubian writers and societies about the move to Khashm al-Girba, in their words. **Scholars:** the open studies that `books-by-order.md` lists; Dafalla, The Nubian Exodus, 1975, read and cited: the officer who led the move wrote it, and the page says so. **States:** the published statements of Egypt, Sudan and the United Kingdom, each with its date. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | Nubian writers and societies, and named people of the moved villages in a scholar's book | yes, for the Nubians; the scholar is named |
   | a text by an Ansar, a Dinka or a Nuer writer | yes, for that community |
   | a report of an officer, of the campaign for the monuments or of a government | no |

- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/british-and-egyptian-rule-and-wadi-halfa.json` with the step `{ "name": "british-and-egyptian-rule-and-wadi-halfa", "run": "selected", "stage": "library", "list": "british-and-egyptian-rule-and-wadi-halfa" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself.

## Steps

1. Branch `wo/D-50b-british-and-egyptian-rule-and-wadi-halfa` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `state/anglo-egyptian-sudan`, “British and Egyptian rule, 1899 to 1955” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Egypt`; `Official position of the United Kingdom`; for the north `Ansar's own account`; for the south `Dinka's own account`; `Nuer's own account` | `area/between-the-niles` |
   | `topic/the-separate-rule-of-the-south`, “The separate rule of the south” | A, `modern` | the same labels, in the same order | `area/south` |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964`, “The drowning of Wadi Halfa and Nubia in 1964”: the example page of kind A | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Egypt`; `Official position of Sudan`; `Nubian's own account` | `area/north` |

3. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `state/anglo-egyptian-sudan` | `state` | `british-and-egyptian-rule` | “Anglo-Egyptian Sudan”: “The rule of Britain and Egypt over Sudan under the agreement of 1899, to the end of 1955.” | D-04 made it, Q541455: the id of the registry; `tie`: “A governor-general ruled from Khartoum.” |
   | `topic/the-separate-rule-of-the-south` | `history` | `british-and-egyptian-rule` | “The separate rule of the south”: “How the southern provinces were closed and ruled apart from the north, from 1922 to 1947.” | `start` 1922, `end` 1947; edge `in_area` to `area/south`; `tie`: “The ordinance of 1922 closed the southern provinces.” |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964` | `flood` | `wadi-halfa-1964` | “The drowning of Wadi Halfa and Nubia”: “The lake behind the High Dam covered Wadi Halfa and the villages of Nubia, and their people were moved to Khashm al-Girba.” | `start` 1964; edge `occurred_at` to `place/wadi-halfa`; `tie`: “The lake covered the town of Wadi Halfa.” |

   `left_to_others`, one list for each frame:
   - `british-and-egyptian-rule`: `protection`. “Condominium” is explained once and is therefore not in the list.
   - `wadi-halfa-1964`: `resettled`, `saved`

   **The frame on the record.** A record by hand carries `x.frame` itself. These records come from an importer, which writes no frame, so each gets its row in `ingest/frames.json`: `"state/anglo-egyptian-sudan": "british-and-egyptian-rule"`. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

4. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | The Nile Waters Agreement of 8 November 1959: United Nations Treaty Series, volume 453, number 6519 | what Egypt paid, to whom, and what each side promised | cites the text as the International Water Law Project prints it (`www.internationalwaterlaw.org`, whose `robots.txt` was open on 26 December 2026), and names both |
   | UNESCO's reports on the campaign for the monuments of Nubia, 1960 to 1980 | which monuments were moved, by whom and with what money | tells the campaign from open studies, and names the villages first |

5. For every account of a row that has no source of its holder, do what “A framed page”, step 4, says: one gap may stand under its label with its one sentence, and a page with two gaps waits. Ask `ground-work` once for the sources that are missing. The other pages of the order are merged without a page that waits.
6. Two fresh readers for each page, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- “Condominium” is explained once, where the row says so.
- The villages that were lost are named, as many as a source lists. A temple that was moved is never told without the village beside it.
- Who gave the order, who moved and who refused to move are named when a source names them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- no opened source prints the payment and its receiver as the agreement of 1959 has them;
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='state/anglo-egyptian-sudan topic/the-separate-rule-of-the-south event/the-drowning-of-wadi-halfa-and-nubia-in-1964'.split();print(sum(x in d for x in want))"` | 3: 3 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/state/anglo-egyptian-sudan.md content/en/topic/the-separate-rule-of-the-south.md content/en/event/the-drowning-of-wadi-halfa-and-nubia-in-1964.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-50b-five.md 15` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: a page on Wadi Halfa that cites the agreement of 1959 names the payment and who received it, when the source does. |
| `for p in state/anglo-egyptian-sudan topic/the-separate-rule-of-the-south event/the-drowning-of-wadi-halfa-and-nubia-in-1964; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count. Say which villages are named, and from which list.
