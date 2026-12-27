# D-51 · The separation of South Sudan, Abyei, the Hala'ib Triangle and Bir Tawil, al-Fashaga

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 4 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Five pieces of land and one border can be read with what was signed and judged in the middle and each state's words beside it. A reader from any of these places sees that the museum has drawn no conclusion.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.24 and 2.30; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The separation of South Sudan in 2011; Abyei”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The vote of January 2011; the award of the Permanent Court of Arbitration of 2009; Security Council resolutions.
   - Perspectives, in this order: Finding of the court; Official positions of South Sudan and Sudan; Ngok Dinka and Misseriya accounts.
   - The museum's own words: "South Sudan became independent on 9 July 2011"; told to that day and no further; "Abyei, whose final status has not been agreed".
   - Left to those who use them: "secession" as blame; "lost south".


2. **The row “The Hala'ib Triangle and Bir Tawil; al-Fashaga”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The agreement of 1899 and the administrative line of 1902; official statements.
   - Perspectives, in this order: Academic consensus; Official positions of Egypt and Sudan, in alphabetical order; Bisharin and Ababda accounts.
   - The museum's own words: "the Hala'ib Triangle, which Egypt administers and Sudan claims": the same words as Egypt's museum is asked to use; no map draws a border line (decision E30 of the engine), and the page tells both lines in words.
   - Left to those who use them: "occupied"; "Egyptian" or "Sudanese" as a settled fact.

- **Sources, by whose account they carry:** **Core:** the result of the vote of January 2011 as its commission printed it; the final award of the Permanent Court of Arbitration of 22 July 2009, read to its dissent; the agreement of 19 January 1899 and the administrative order of 1902, in a printed edition; for al-Fashaga the treaty of 1902 between Britain and Ethiopia and the exchange of notes of 1972. **States:** the papers of the table, each with its day. **Communities:** named witnesses of the Ngok Dinka and the Misseriya in the papers of the court, and what both peoples have published; Bisharin and Ababda writers. **Scholars:** the studies of the table “Each account has its document”, and what `books-by-order.md` adds. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | the words of a named witness of the Ngok Dinka or the Misseriya, as the papers of the court at The Hague print them | yes, for that people; the papers are named |
   | the memorials of the two parties before the court | no: one is of the government, the other of the movement that signed the agreement of 2005 |
   | a Bisharin or an Ababda writer | yes, for that people |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `event/the-separation-of-south-sudan-in-2011` | `Finding of the UN Security Council` | wished | Resolution 1996 (2011), 8 July 2011 | not opened yet: asked for by its number, in the table of papers under “Steps” |
   | `event/the-separation-of-south-sudan-in-2011` | `Academic consensus` or `Academic debate` | needed | Kumsa, study of the way of South Sudan to independence, 2017 | not opened yet: `https://doi.org/10.22363/2313-2272-2017-17-4-513-523` |
   | `event/the-separation-of-south-sudan-in-2011` | `Official position of South Sudan` | needed | President Salva Kiir, speech at the proclamation of independence, Juba, 9 July 2011, 14 pages (a scan) | opened on 26 December 2026: `https://dl.tufts.edu/concern/pdfs/zw12zh223` |
   | `event/the-separation-of-south-sudan-in-2011` | `Official position of Sudan` | needed | Embassy of Sudan in Washington, 8 July 2011: Sudan recognises the new state | opened on 26 December 2026: `https://www.prnewswire.com/news-releases/the-republic-of-sudan-is-the-first-to-recognize-southern-sudan-as-a-country-125224644.html` |
   | `event/the-separation-of-south-sudan-in-2011` | `Ngok Dinka's own account` | wished | Agreement of the conference of Misseriya and Dinka Ngok, Kadugli, 13 January 2011, signed by leaders of both | opened on 26 December 2026: `https://www.peaceagreements.org/view/1671/` |
   | `event/the-separation-of-south-sudan-in-2011` | `Misseriya's own account` | wished | Agreement of the conference of Misseriya and Dinka Ngok, Kadugli, 13 January 2011, signed by leaders of both | opened on 26 December 2026: `https://www.peaceagreements.org/view/1671/` |
   | `place/abyei` | `Finding of the Permanent Court of Arbitration` | needed | The final award of the Permanent Court of Arbitration of 22 July 2009, The Government of Sudan and the Sudan People's Liberation Movement/Army (Abyei Arbitration), with the dissent | not opened yet: asked for, point 23 |
   | `place/abyei` | `Official position of South Sudan` | needed | Transitional Constitution of the Republic of South Sudan, 2011, article 1, on the Abyei Area | opened on 26 December 2026: `https://www.constituteproject.org/constitution/South_Sudan_2011` |
   | `place/abyei` | `Official position of Sudan` | needed | Interim National Constitution of the Republic of the Sudan, 2005, article 183, on the Abyei Area | opened on 26 December 2026: `https://www.constituteproject.org/constitution/Sudan_2005` |
   | `place/abyei` | `Ngok Dinka's own account` | needed | Agreement of the conference of Misseriya and Dinka Ngok, Kadugli, 13 January 2011, signed by leaders of both | opened on 26 December 2026: `https://www.peaceagreements.org/view/1671/` |
   | `place/abyei` | `Misseriya's own account` | needed | Agreement of the conference of Misseriya and Dinka Ngok, Kadugli, 13 January 2011, signed by leaders of both | opened on 26 December 2026: `https://www.peaceagreements.org/view/1671/` |
   | `place/halaib-triangle` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Faisal Abdel Rahman Ali Taha, “Some Legal Aspects of the Anglo-Egyptian Condominium over the Sudan: 1899–1954”, British Yearbook of International Law 76, 2005 | missing; the book is asked for, point 20 |
   | `place/halaib-triangle` | `Official position of Egypt` | needed | State Information Service, statement on the poll of Russia Today, 12 May 2018 | opened on 26 December 2026: `https://sis.gov.eg/en/media-center/press-releases/sis-russia-todays-provocative-poll-rejected-and-condemned/` |
   | `place/halaib-triangle` | `Official position of Sudan` | needed | The letters of Sudan to the Security Council on the Hala'ib Triangle | not opened yet: asked for, point 21 |
   | `place/halaib-triangle` | `Ababda's own account` | wished | – | missing: none known |
   | `place/halaib-triangle` | `Bisharin's own account` | wished | – | missing: none known |
   | `place/al-fashaga` | `Academic consensus` or `Academic debate` | needed | Sulieman, study of al-Fashaga, 2025 | not opened yet: `https://doi.org/10.1080/24749508.2024.2430038` |
   | `place/al-fashaga` | `Official position of Ethiopia` | needed | Ministry of Foreign Affairs of Ethiopia, press statement, 18 February 2021 | opened on 26 December 2026: `https://ethiopianembassy.org/press-statement-on-ethiopia-sudan-border-february-18-2021/` |
   | `place/al-fashaga` | `Official position of Sudan` | needed | A paper of Sudan's own on al-Fashaga | not opened yet: asked for, point 22 |

- **What is not in hand today,** by `proof.py sources`: 9 of 19 accounts, 6 needed and 3 wished. **Would wait today:** `place/halaib-triangle`, `place/al-fashaga`. **One gap:** `event/the-separation-of-south-sudan-in-2011`, `place/abyei`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/the-line-of-2011-and-the-borders.json` with the step `{ "name": "the-line-of-2011-and-the-borders", "run": "selected", "stage": "library", "list": "the-line-of-2011-and-the-borders" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself. If the pages have a new family: `site/promises.json`, one line.

## Steps

1. Branch `wo/D-51-the-line-of-2011-and-the-borders` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-51-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **Write these pages,** each as “A framed page” says. The labels of the table are those that the row allows, in its order. Into the frame of a page go only the labels whose account has a document in the end, and the one stated gap.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-separation-of-south-sudan-in-2011`, “The separation of South Sudan in 2011” | B | `Finding of the UN Security Council`; `Academic consensus` or `Academic debate`; `Official position of South Sudan`; `Official position of Sudan`; `Ngok Dinka's own account`; `Misseriya's own account` | `area/south` |
   | `place/abyei`, “Abyei”: the example page of kind B | B | `Finding of the Permanent Court of Arbitration`; `Official position of South Sudan`; `Official position of Sudan`; `Ngok Dinka's own account`; `Misseriya's own account` | `area/south` |
   | `place/halaib-triangle`, “The Hala'ib Triangle and Bir Tawil” | B | `Academic consensus` or `Academic debate`; `Official position of Egypt`; `Official position of Sudan`; `Ababda's own account`; `Bisharin's own account` | `area/east` |
   | `place/al-fashaga`, “Al-Fashaga” | B | `Academic consensus` or `Academic debate`; `Official position of Ethiopia`; `Official position of Sudan` | `area/east` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, in the order of the accounts on its page | Stands on |
   |---|---|---|
   | `why-the-south-left.json`, “Why the south left” | `Academic consensus`; `Official position of South Sudan`; `Official position of Sudan` | `event/the-separation-of-south-sudan-in-2011` |

4. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `event/the-separation-of-south-sudan-in-2011` | `independence` | `separation-and-abyei` | “The separation of South Sudan”: “The south voted in January 2011, and South Sudan became independent on 9 July 2011.” | `start` 2011; edge `in_area` to `area/south`; `tie`: “South Sudan became independent on 9 July 2011.” |
   | `place/abyei` | `region` | `separation-and-abyei` | “Abyei”: “Abyei, whose final status has not been agreed.” | D-02 made it, with the flag `contested`; `tie`: “The Ngok Dinka live in Abyei, and the Misseriya bring their cattle there.” |
   | `place/halaib-triangle` | `region` | `borders-of-1899-and-1902` | “The Hala'ib Triangle”: “The Hala'ib Triangle, which Egypt administers and Sudan claims.” | D-02 made it, with the flag `contested`; edge `in_area` to `area/east`. `place/bir-tawil` has a record of its own with one sentence and the link: its page is that of the triangle |
   | `place/al-fashaga` | `region` | `borders-of-1899-and-1902` | “Al-Fashaga”: “Farmland between the Atbara and the Setit, which Sudan and Ethiopia both claim.” | D-02 made it, with the flag `contested`; edge `in_area` to `area/east` |

   `left_to_others`, one list for each frame:
   - `separation-and-abyei`: `secession`, `lost south`
   - `borders-of-1899-and-1902`: `occupied`. “Egyptian” and “Sudanese” as a settled fact are held by the readers, because the two words stand in the labels.

   **The frame on the record,** only for a page that goes in. A record by hand then carries `x.frame` itself. These records come from an importer, which writes no frame, so each gets its row in `ingest/frames.json` when its page goes in: `"place/abyei": "separation-and-abyei"`, `"place/halaib-triangle": "borders-of-1899-and-1902"`, `"place/al-fashaga": "borders-of-1899-and-1902"`. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | Resolution 1996 (2011) of the Security Council, 8 July 2011 | what the Council said of the independence on the next day | tells the vote and the day from the commission of the referendum and from the two states, leaves the label `Finding of the UN Security Council` out, and names the gap |
   | Resolution 1990 (2011) on Abyei | the force in Abyei and what it was asked to do | tells Abyei from the award of 2009, the protocol of 2004 (`www.peaceagreements.org`) and the words of both states and both peoples; it says in one line that a UN force has been there since 2011, when an open source says so |
   | Letters of Egypt and Sudan to the Security Council on the triangle, from 1958 on | the claims of both states, with their days | gives each claim as an official page or an open study with the text of the letter prints it, and names both the letter and the study |
   | The notes of Ethiopia and Sudan of 1972 on their border, in the United Nations Treaty Series | what the two states agreed on the farms of al-Fashaga | tells it from an open study that quotes the notes; else the gap is named |

6. **When the look of step 1 leaves an account without a document,** “A framed page”, step 4, decides: a needed account is the one stated gap of its page, whose sentence begins exactly “The museum has found no published text of”; a second needed account without a document lets the page wait (“A page that waits”); a wished one leaves its label out, and the closing part names it. A page keeps two accounts with a source, always. Send what is missing to `ground-work` once, by its points. The other pages of the order are merged without a page that waits.
7. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- “The Hala'ib Triangle, which Egypt administers and Sudan claims” and “Abyei, whose final status has not been agreed” stand to the letter.
- The separation is told to 9 July 2011 and no further. What followed stands on no page of this museum.
- No line is drawn at the triangle, Bir Tawil, Abyei and al-Fashaga, on no map (decision E30 of the engine). The page tells the lines in words: the 22nd parallel of 1899, and the administrative line of 1902.
- Egypt's museum tells the triangle too. The words are the same on both sides: send a word that would differ to the lead before it is merged.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the award does not come: `docs.pca-cpa.org` refused our program on 26 December 2026, and the page on Abyei cannot do without the court's own words;
- the row names no Ethiopian position for al-Fashaga, and section 1 of the frames does: use the label, and say so in the pull request;
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='event/the-separation-of-south-sudan-in-2011 place/abyei place/halaib-triangle place/al-fashaga tension/why-the-south-left'.split();print(sum(x in d for x in want))"` | 5: 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-separation-of-south-sudan-in-2011.md content/en/place/abyei.md content/en/place/halaib-triangle.md content/en/place/al-fashaga.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-51-looked.md` | 0 open: one row for each needed account that the table does not show as opened: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-51-five.md 5 content/en/event/the-separation-of-south-sudan-in-2011.md content/en/place/abyei.md content/en/place/halaib-triangle.md content/en/place/al-fashaga.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the award of 2009 changed the borders of an expert commission in part: the page says which part it kept and which it changed. |
| `for p in event/the-separation-of-south-sudan-in-2011 place/abyei place/halaib-triangle place/al-fashaga; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing, needed and wished apart, and where each was looked for; the answers of both readers; the last page read of each source that ends in a judgment or a count.
