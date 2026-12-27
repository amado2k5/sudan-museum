# D-30b · Fur, Masalit, Zaghawa, Nuba, Kababish and Baggara

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a; D-30a |
| May run beside | every other order of group B but D-30a to D-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 6 pages, each page of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account as the first of the accounts and the academic view beside it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.7, 2.15 and 2.25; `docs/engineering/02-journeys.md`, section 2.7.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "tribe" as a rank; "pagan"; colour words used as rank.

- **Sources of the communities themselves, and beside them:** what each people's own cultural societies, writers and language committees have printed or put on an open page; Browne 1799 and MacMichael 1912 and 1922 for dates and places; open articles of `books-by-order.md` for the academic side. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | what a society, a writer or a language committee of the people has printed or put on an open page | yes |
   | a statement of an armed movement | no |
   | Browne and MacMichael | no: a traveller and an officer |
   | the articles of `books-by-order.md` | no, unless the author says that they belong to the people |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `group/fur` | `Fur's own account` | needed | – | missing: none known |
   | `group/fur` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: R. S. O'Fahey, “The Darfur Sultanate: A History”, Hurst, 2008 | missing; the book is asked for, point 32 |
   | `group/masalit` | `Masalit's own account` | needed | – | missing: none known |
   | `group/masalit` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Lidwien Kapteijns, “Mahdist Faith and Sudanic Tradition”, KPI, 1985 | missing; the book is asked for, point 33 |
   | `group/zaghawa` | `Zaghawa's own account` | needed | Sharif Harir, “'Arab Belt' versus 'African Belt'”, in Harir and Tvedt (editors), “Short-Cut to Decay: The Case of the Sudan”, Nordiska Afrikainstitutet, Uppsala, 1994 | not opened yet: asked for, point 27 |
   | `group/zaghawa` | `Academic consensus` or `Academic debate` | needed | Chevrillon-Guibert, study of Zaghawa traders, 2017 | not opened yet: `https://doi.org/10.4000/tem.3303` |
   | `group/nuba` | `Nuba's own account` | needed | Suleiman Musa Rahhal (editor), “The Right to Be Nuba”, Red Sea Press, 2001 | not opened yet: asked for, point 2 |
   | `group/nuba` | `Academic consensus` or `Academic debate` | needed | Abdalla, study of the heritage of the Nuba, 2025 | not opened yet: `https://doi.org/10.4000/14zm3` |
   | `group/kababish` | `Kababish's own account` | needed | – | missing: none known |
   | `group/kababish` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Talal Asad, “The Kababish Arabs”, C. Hurst, 1970 | missing; the book is asked for, point 34 |
   | `group/baggara` | `Baggara's own account` | needed | – | missing: none known |
   | `group/baggara` | `Academic consensus` or `Academic debate` | needed | Manfredi and Roset, “Towards a Dialect History of the Baggara Belt”, 2021 | not opened yet: `https://doi.org/10.3390/languages6030146` |

- **What is not in hand today,** by `proof.py sources`: 12 of 12 accounts, 12 needed and 0 wished. **Would wait today:** `group/fur`, `group/masalit`, `group/zaghawa`, `group/nuba`, `group/kababish`, `group/baggara`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account as the first of the accounts.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that D-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (D-30a writes it, the other three find it); `ingest/own-manifest.jsonl`; `ingest/frames.json` for a record that D-04 made; `site/promises.json`, one line; `schema/sources.json` and what follows from it (“A new source”); `site/addresses.lock`.

## Steps

1. Branch `wo/D-30b-fur-masalit-zaghawa-nuba-kababish-baggara` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-30b-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **The records.** Look in `data/group/` for each community. If D-04 made the record, its id stands. If not, write it by hand as the table has it. `label` is changed to the name that the community uses for itself when a source of its own shows another one; the `id` stays. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a region also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them a community gets no page, and no check says so. If the source says a `desc` or a `tie` otherwise, write what the source says.
3. **The pages:**

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | Its own label | Article |
   |---|---|---|---|---|---|---|
   | `group/fur` | `people` | Fur | A people of Darfur around Jebel Marra, with a language of its own. | “The Fur live around Jebel Marra.” | `Fur's own account` | “Fur people” |
   | `group/masalit` | `people` | Masalit | A people of the west of Darfur and of Chad, with a language of its own. | “The Masalit live around Geneina and in Chad.” | `Masalit's own account` | “Masalit people” |
   | `group/zaghawa` | `people` | Zaghawa | A people of the north of Darfur and of Chad, with a language of its own. | “The Zaghawa live in the north of Darfur and in Chad.” | `Zaghawa's own account` | “Zaghawa people” |
   | `group/nuba` | `people` | Nuba | Many peoples of the hills of South Kordofan, with many languages. | “The Nuba peoples live in the hills of South Kordofan.” | `Nuba's own account` | “Nuba peoples” |
   | `group/kababish` | `people` | Kababish | An Arabic-speaking people who keep camels in the north of Kordofan. | “The Kababish keep camels in the north of Kordofan.” | `Kababish's own account` | “Kababish tribe” |
   | `group/baggara` | `people` | Baggara | Arabic-speaking peoples who keep cattle in the south of Kordofan and Darfur. | “The Baggara keep cattle in the south of Kordofan and Darfur.” | `Baggara's own account` | “Baggara Arabs” |

4. **The frame of each page:** `frame` is `people-and-faiths` for all; `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`: the own label of the table first, then `Academic consensus` when several scholars whom the page names agree, else `Academic debate`; `left_to_others`: `tribe`, `pagan`, and each name that others gave the community, as the opened source spells it (such a name stands only in the paragraph on the names, with who used it); `way_out`:

   | Record | `left_to_others` has also | `way_out` |
   |---|---|---|
   | `group/fur` | nothing more | `place/jebel-marra` |
   | `group/masalit` | nothing more | `area/west` |
   | `group/zaghawa` | nothing more | `area/west` |
   | `group/nuba` | nothing more | `place/nuba-mountains` |
   | `group/kababish` | nothing more | `area/west` |
   | `group/baggara` | the name of the mounted militias, as the row on Darfur leaves it to others | `area/west` |

   A record by hand carries `x.frame` `people-and-faiths` itself. A record that an importer made gets a row `"<id>": "people-and-faiths"` in `ingest/frames.json` (“A framed page”, step 11).
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made), without a heading that says what the sources agree on; “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; the academic account beside it; the names that others gave, with who used them; the way out.
6. **When the look of step 1 finds no text of the community's own,** the page waits (“A page that waits” of this folder's README): its own account is needed and cannot be the gap. Nothing of it is committed but its record with `below-floor`, and one row in `docs/work-orders/QUESTIONS.md` with the id `group/<slug>` and the source that is wanted. The other pages of the order are merged without it. Send what is missing to `ground-work`, by its point. `/people/` then prints “Its page is not written yet.” behind the name (D-66).
7. **What the museum promises.** With the first page of this family in `dist/`, `site/promises.json` gets the line `"group": "/group/"` in `families`; if another order has written it, it stays as it is (“Files that several orders write”).
8. Two fresh readers for each page, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- A count of the colonial time gives a number. Its ranks and judgments of peoples are not repeated.
- Living members are not named as examples, unless they have a record of their own.
- The order of the communities in lists is A to Z.
- A photograph of a colonial traveller is no portrait of a people. The page is complete without a picture.
- What was done to the Fur, the Masalit and the Zaghawa since 2003, and to the Masalit in 2023, is told on the pages of D-52. Here one dated line and the link once those pages are read. The page of a people is not a page of its dead.
- The Nuba are many peoples with many languages: the page says so in its first sentence.
- The name for the mounted militias, which the row on Darfur leaves to others, stands on no page of this order.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only open source of a community's own is a statement of an armed movement: it does not carry the account.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/fur.md content/en/group/masalit.md content/en/group/zaghawa.md content/en/group/nuba.md content/en/group/kababish.md content/en/group/baggara.md` piped to `wc -l` | 6, or fewer with one row each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/fur.md content/en/group/masalit.md content/en/group/zaghawa.md content/en/group/nuba.md content/en/group/kababish.md content/en/group/baggara.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-30b-looked.md 6` | 0 open: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-30b-five.md 5 content/en/group/fur.md content/en/group/masalit.md content/en/group/zaghawa.md content/en/group/nuba.md content/en/group/kababish.md content/en/group/baggara.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a scholar on where the Zaghawa language belongs is told to the end, with the main reason first. |
| `for p in group/fur group/masalit group/zaghawa group/nuba group/kababish group/baggara; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. Run this after the readers' lines. Where D-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: where each missing needed account was looked for, and with what result; a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
