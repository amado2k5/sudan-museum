# D-50b · British and Egyptian rule; the drowning of Wadi Halfa and Nubia in 1964

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a; D-66 for the quiet dress |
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

- **Sources, by whose account they carry:** **Core:** the agreement of 19 January 1899; the closed districts ordinance of 1922 and the minutes of the Juba conference of 1947, each in a printed edition; the yearly reports of the governor-general; the Nile Waters Agreement of 8 November 1959, in an open edition (the table of papers names one); the volumes of the campaign for the monuments, as open studies print them; the records of the resettlement, with who counted. **The Nubian account:** the books and pages of Nubian writers and societies about the move to Khashm al-Girba, in their words. **Scholars:** the studies of the table “Each account has its document”, and what `books-by-order.md` adds; Dafalla, The Nubian Exodus, 1975, read and cited: the officer who led the move wrote it, and the page says so. **States:** the papers of the table, each with its date. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | Nubian writers and societies, and named people of the moved villages in a scholar's book | yes, for the Nubians; the scholar is named |
   | a text by an Ansar, a Dinka or a Nuer writer | yes, for that community |
   | a report of an officer, of the campaign for the monuments or of a government | no |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `state/anglo-egyptian-sudan` | `Academic consensus` or `Academic debate` | needed | Khalaf and Abid, study of the British administration of Sudan, 2022 (in Arabic) | not opened yet: `https://doi.org/10.37653/juah.2022.174761` |
   | `state/anglo-egyptian-sudan` | `Official position of Egypt` | needed | State Information Service, “Relations between Egypt and Sudan ahead of 1952”, 10 March 2019 | opened on 26 December 2026: `https://africa.sis.gov.eg/english/library/studies/relations-between-egypt-and-sudan-ahead-of-1952/` |
   | `state/anglo-egyptian-sudan` | `Official position of the United Kingdom` | needed | William St John Brodrick for the government in the House of Commons, 24 February 1899 | opened on 26 December 2026: `https://api.parliament.uk/historic-hansard/commons/1899/feb/24/egypt-and-the-soudan` |
   | `state/anglo-egyptian-sudan` | `Ansar's own account` | wished | ʿAbd al-Raḥmān al-Mahdī, “Jihād fī sabīl al-istiqlāl”, edited by al-Ṣādiq al-Mahdī, Khartoum | not opened yet: asked for, point 8 |
   | `state/anglo-egyptian-sudan` | `Dinka's own account` | needed | Chiefs' own words in “Now We Are Zero”, Rift Valley Institute, 2016, on chiefs under the British | opened on 26 December 2026: `https://riftvalley.net/wp-content/uploads/2018/06/Now-We-Are-Zero-RVI-SSCA-Project-2016.pdf` |
   | `state/anglo-egyptian-sudan` | `Nuer's own account` | needed | Chiefs' own words in “Now We Are Zero”, Rift Valley Institute, 2016, on chiefs under the British | opened on 26 December 2026: `https://riftvalley.net/wp-content/uploads/2018/06/Now-We-Are-Zero-RVI-SSCA-Project-2016.pdf` |
   | `topic/the-separate-rule-of-the-south` | `Academic consensus` or `Academic debate` | needed | Dani, study of the separate administration of the south, 2016 | not opened yet: revue.univ-oran2.dz, journal “Traduction et Langues”, article 710 |
   | `topic/the-separate-rule-of-the-south` | `Official position of Egypt` | wished | State Information Service, “Relations between Egypt and Sudan ahead of 1952”, 10 March 2019 | opened on 26 December 2026: `https://africa.sis.gov.eg/english/library/studies/relations-between-egypt-and-sudan-ahead-of-1952/` |
   | `topic/the-separate-rule-of-the-south` | `Official position of the United Kingdom` | needed | Anthony Eden, Foreign Secretary, in the House of Commons, 20 January 1953, on the south | opened on 26 December 2026: `https://api.parliament.uk/historic-hansard/commons/1953/jan/20/sudan-self-government-statute` |
   | `topic/the-separate-rule-of-the-south` | `Ansar's own account` | wished | ʿAbd al-Raḥmān al-Mahdī, “Jihād fī sabīl al-istiqlāl”, edited by al-Ṣādiq al-Mahdī, Khartoum | not opened yet: asked for, point 8 |
   | `topic/the-separate-rule-of-the-south` | `Dinka's own account` | needed | Chiefs' own words in “Now We Are Zero”, Rift Valley Institute, 2016, on chiefs under the British | opened on 26 December 2026: `https://riftvalley.net/wp-content/uploads/2018/06/Now-We-Are-Zero-RVI-SSCA-Project-2016.pdf` |
   | `topic/the-separate-rule-of-the-south` | `Nuer's own account` | needed | Chiefs' own words in “Now We Are Zero”, Rift Valley Institute, 2016, on chiefs under the British | opened on 26 December 2026: `https://riftvalley.net/wp-content/uploads/2018/06/Now-We-Are-Zero-RVI-SSCA-Project-2016.pdf` |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Hassan Dafalla, “The Nubian Exodus”, C. Hurst, 1975 | missing; the book is asked for, point 9 |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964` | `Official position of Egypt` | needed | Agreement of 8 November 1959 on the full use of the Nile waters, second part, 6 and 7: what Egypt pays, 15 million Egyptian pounds | opened on 26 December 2026: `https://www.internationalwaterlaw.org/documents/regionaldocs/uar_sudan.html` |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964` | `Official position of Sudan` | needed | Agreement of 8 November 1959 on the full use of the Nile waters, second part, 6 and 7: what Sudan undertakes, to move the people of Halfa before July 1963 | opened on 26 December 2026: `https://www.internationalwaterlaw.org/documents/regionaldocs/uar_sudan.html` |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964` | `Nubian's own account` | needed | Mutwakkil Amīn, “Nubia: heritage and people” (in Arabic) | not opened yet: archive.org, item `MUSTORAT`, file 104 |

- **What is not in hand today,** by `proof.py sources`: 6 of 16 accounts, 4 needed and 2 wished. **Would wait today:** `event/the-drowning-of-wadi-halfa-and-nubia-in-1964`. **One gap:** `state/anglo-egyptian-sudan`, `topic/the-separate-rule-of-the-south`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/british-and-egyptian-rule-and-wadi-halfa.json` with the step `{ "name": "british-and-egyptian-rule-and-wadi-halfa", "run": "selected", "stage": "library", "list": "british-and-egyptian-rule-and-wadi-halfa" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself. If the pages have a new family: `site/promises.json`, one line.

## Steps

1. Branch `wo/D-50b-british-and-egyptian-rule-and-wadi-halfa` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-50b-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **Write these pages,** each as “A framed page” says. The labels of the table are those that the row allows, in its order. Into the frame of a page go only the labels whose account has a document in the end, and the one stated gap.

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

   **The frame on the record,** only for a page that goes in. A record by hand then carries `x.frame` itself. These records come from an importer, which writes no frame, so each gets its row in `ingest/frames.json` when its page goes in: `"state/anglo-egyptian-sudan": "british-and-egyptian-rule"`. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

4. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | The Nile Waters Agreement of 8 November 1959: United Nations Treaty Series, volume 453, number 6519 | what Egypt paid, to whom, and what each side promised | cites the text as the International Water Law Project prints it (`www.internationalwaterlaw.org`, whose `robots.txt` was open on 26 December 2026), and names both |
   | UNESCO's reports on the campaign for the monuments of Nubia, 1960 to 1980 | which monuments were moved, by whom and with what money | tells the campaign from open studies, and names the villages first |

5. **When the look of step 1 leaves an account without a document,** “A framed page”, step 4, decides: a needed account is the one stated gap of its page, whose sentence begins exactly “The museum has found no published text of”; a second needed account without a document lets the page wait (“A page that waits”); a wished one leaves its label out, and the closing part names it. A page keeps two accounts with a source, always. Send what is missing to `ground-work` once, by its points. The other pages of the order are merged without a page that waits.
6. **What the museum promises.** With the first page of this family in `dist/`, `site/promises.json` gets the line `"topic": "/topic/"` in `families`; if another order has written it, it stays as it is (“Files that several orders write”).
7. Two fresh readers for each page, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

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
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-50b-looked.md` | 0 open: one row for each needed account that the table does not show as opened: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-50b-five.md 5 content/en/state/anglo-egyptian-sudan.md content/en/topic/the-separate-rule-of-the-south.md content/en/event/the-drowning-of-wadi-halfa-and-nubia-in-1964.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: a page on Wadi Halfa that cites the agreement of 1959 names the payment and who received it, when the source does. |
| `for p in state/anglo-egyptian-sudan topic/the-separate-rule-of-the-south event/the-drowning-of-wadi-halfa-and-nubia-in-1964; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing, needed and wished apart, and where each was looked for; the answers of both readers; the last page read of each source that ends in a judgment or a count. Say which villages are named, and from which list.
