# D-50b · British and Egyptian rule; the drowning of Wadi Halfa and Nubia in 1964

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 3 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The rule of two states over a third land, the closed districts of the south, and the flooding of Nubia can be read with what was signed and counted in the middle. A Nubian family finds its own account first on the page of its lost towns.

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
   - Perspectives, in this order: Nubian account; Academic consensus; Official positions of Egypt and Sudan.
   - The museum's own words: flooded, moved to Khashm al-Girba, lost.
   - Left to those who use them: "resettled" as the whole story; "saved" for the temples without the villages.

- **Sources, by whose account they carry:** **Core:** the agreement of 19 January 1899; the closed districts ordinance of 1922 and the minutes of the Juba conference of 1947, each in a printed edition; the yearly reports of the governor-general; the Nile Waters Agreement of 8 November 1959, in the United Nations Treaty Series; the reports of the UNESCO campaign; the records of the resettlement, with who counted. **The Nubian account:** the books and pages of Nubian writers and societies about the move to Khashm al-Girba, in their words. **Scholars:** the open studies that `books-by-order.md` lists; Dafalla, The Nubian Exodus, 1975, read and cited: the officer who led the move wrote it, and the page says so. **States:** the published statements of Egypt, Sudan and the United Kingdom, each with its date. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. A page without a record gets it by “Records by hand”, in `ingest/selected/british-and-egyptian-rule-and-wadi-halfa.json` with the step `{ "name": "british-and-egyptian-rule-and-wadi-halfa", "run": "selected", "stage": "library", "list": "british-and-egyptian-rule-and-wadi-halfa" }` at the end of `ingest/order.json`; a record that stands under a frame carries `"flags":["contested"]` or the key `x.frame`.

## Steps

1. Branch `wo/D-50b-british-and-egyptian-rule-and-wadi-halfa` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `state/anglo-egyptian-sudan`, “British and Egyptian rule, 1899 to 1955” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Egypt`; `Official position of the United Kingdom`; the own accounts of the north and of the south, each under the name of a people | `area/between-the-niles` |
   | `topic/the-separate-rule-of-the-south`, “The separate rule of the south” | A, `modern` | the same labels, in the same order: both pages carry the frame `british-and-egyptian-rule` | `area/south` |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964`, “The drowning of Wadi Halfa and Nubia in 1964”: the example page of kind A | A and D: see step 4 | `Nubian's own account`; `Academic consensus` or `Academic debate`; `Official position of Egypt`; `Official position of Sudan` | `area/north` |

3. **What binds each record to this land.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Look at the record that D-04 made, and use its id where it differs from this table; where it is missing, write it by hand: the separate rule of the south has `start` 1899, the kind `history` and the edge to the south; the drowning of Wadi Halfa has `start` 1964, the kind `flood` and an edge to `place/wadi-halfa`. A `tie` is a sentence that a source says, and `x.s.tie` names the source.
4. **The order of the Wadi Halfa page.** The row belongs to two kinds, A and D, and puts the Nubian account first. The engine knows no order that begins with a community and has room for official positions: `check frames` refuses the row in every order that it has. The row of the frames holds. So write the page in the order of the row, let both readers read it, and leave it on its branch until the engine has answered the row of 26 December 2026 in `docs/work-orders/QUESTIONS.md`. The two other pages of this order are merged without it. Do not change the order of the accounts, and do not hide the official positions in the core, to make the check pass.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing. A page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- “Condominium” is explained once, where the row says so.
- The villages that were lost are named, as many as a source lists. A temple that was moved is never told without the village beside it.
- Who gave the order, who moved and who refused to move are named when a source names them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the two readers want the order of step 4 changed: the row of the frames stands above both.
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/state/anglo-egyptian-sudan.md content/en/topic/the-separate-rule-of-the-south.md content/en/event/the-drowning-of-wadi-halfa-and-nubia-in-1964.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-50b-five.md 15` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: a page on Wadi Halfa that cites the agreement of 1959 names the payment and who received it, when the source does. |
| `for p in state/anglo-egyptian-sudan topic/the-separate-rule-of-the-south event/the-drowning-of-wadi-halfa-and-nubia-in-1964; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count. Say whether the Wadi Halfa page waits.
