# D-51 · The separation of South Sudan, Abyei, the Hala'ib Triangle and Bir Tawil, al-Fashaga

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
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
   - The museum's own words: "the Hala'ib Triangle, which Egypt administers and Sudan claims": the same words as Egypt's museum is asked to use; every map carries both lines.
   - Left to those who use them: "occupied"; "Egyptian" or "Sudanese" as a settled fact.

- **Sources, by whose account they carry:** **Core:** the result of the vote of January 2011 as its commission printed it; resolution 1999 (2011) and the resolutions on Abyei; the final award of the Permanent Court of Arbitration of 22 July 2009, read to its dissent; the agreement of 19 January 1899 and the administrative order of 1902, in a printed edition; for al-Fashaga the treaty of 1902 between Britain and Ethiopia and the exchange of notes of 1972. **States:** letters of Egypt, Sudan, South Sudan and Ethiopia to the Security Council, by document number and day; official pages. **Communities:** the Ngok Dinka and the Misseriya in their submissions to the court and their own publications; Bisharin and Ababda writers. **Scholars:** the open studies that `books-by-order.md` lists. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. A page without a record gets it by “Records by hand”, in `ingest/selected/the-line-of-2011-and-the-borders.json` with the step `{ "name": "the-line-of-2011-and-the-borders", "run": "selected", "stage": "library", "list": "the-line-of-2011-and-the-borders" }` at the end of `ingest/order.json`; a record that stands under a frame carries `"flags":["contested"]` or the key `x.frame`.

## Steps

1. Branch `wo/D-51-the-line-of-2011-and-the-borders` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-separation-of-south-sudan-in-2011`, “The separation of South Sudan in 2011” | B | `Finding of` the body that the page cites; `Academic consensus` or `Academic debate`; `Official position of South Sudan`; `Official position of Sudan`; the own accounts, each named | `area/south` |
   | `place/abyei`, “Abyei”: the example page of kind B | B | `Finding of the Permanent Court of Arbitration`; `Official position of South Sudan`; `Official position of Sudan`; `Ngok Dinka's own account`; `Misseriya's own account`: it shares the frame `separation-and-abyei` with the page above | `area/south` |
   | `place/halaib-triangle`, “The Hala'ib Triangle and Bir Tawil” | B | `Academic consensus` or `Academic debate`; `Official position of Egypt`; `Official position of Sudan`; `Ababda's own account`; `Bisharin's own account` | `area/east` |
   | `place/al-fashaga`, “Al-Fashaga” | B | `Academic consensus` or `Academic debate`; `Official position of Ethiopia`; `Official position of Sudan`: it shares the frame `borders-of-1899-and-1902` with the page above | `area/east` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, by the row of section 5 of the frames | Stands on |
   |---|---|---|
   | `why-the-south-left.json`, “Why the south left” | `Official position of South Sudan`; `Official position of Sudan`; `Academic consensus` | `event/the-separation-of-south-sudan-in-2011` |

4. **What binds each record to this land.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Look at the record that D-04 made, and use its id where it differs from this table; where it is missing, write it by hand: the separation has `start` 2011 and the kind `independence`; the three places come from D-02 with the flag `contested`. `place/bir-tawil` has its own record with one sentence and the link: its page is that of the triangle. A `tie` is a sentence that a source says, and `x.s.tie` names the source.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing. A page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- “The Hala'ib Triangle, which Egypt administers and Sudan claims” and “Abyei, whose final status has not been agreed” stand to the letter.
- The separation is told to 9 July 2011 and no further. What followed stands on no page of this museum.
- No line is drawn on any map until question 1 of the README is answered. The page tells the lines in words: the 22nd parallel of 1899, and the administrative line of 1902.
- Egypt's museum tells the triangle too. The words are the same on both sides: send a word that would differ to the lead before it is merged.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the row names no Ethiopian position for al-Fashaga, and section 1 of the frames does: use the label, and say so in the pull request;
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-separation-of-south-sudan-in-2011.md content/en/place/abyei.md content/en/place/halaib-triangle.md content/en/place/al-fashaga.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-51-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the award of 2009 changed the borders of an expert commission in part: the page says which part it kept and which it changed. |
| `for p in event/the-separation-of-south-sudan-in-2011 place/abyei place/halaib-triangle place/al-fashaga; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
