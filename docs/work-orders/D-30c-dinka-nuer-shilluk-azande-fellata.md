# D-30c · Dinka, Nuer, Shilluk, Azande (to 2011) and Fellata

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a; D-30b |
| May run beside | every other order of group B but D-30a to D-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 5 pages, each page of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames |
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

- **Sources of the communities themselves, and beside them:** songs, tales and histories that members have printed or put on an open page; the texts of Francis Mading Deng, read and cited only; for the academic side Evans-Pritchard's articles in “Sudan Notes and Records” as far as they are open, Westermann, The Shilluk People, 1912, and open articles of `books-by-order.md`. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | songs, tales and histories whose singer, teller or writer is named and belongs to the people | yes, also when a scholar or a missionary prints them, who is then named |
   | the texts of Francis Mading Deng | yes, for the Dinka |
   | the own words of Evans-Pritchard and Westermann | no: scholars from outside |
   | the articles of `books-by-order.md` | no, unless the author says that they belong to the people |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `group/dinka` | `Dinka's own account` | needed | Francis Mading Deng, “The Dinka and Their Songs”, Clarendon Press, 1973 | not opened yet: asked for, point 35 |
   | `group/dinka` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Godfrey Lienhardt, “Divinity and Experience: The Religion of the Dinka”, Clarendon Press, 1961 | missing; the book is asked for, point 36 |
   | `group/nuer` | `Nuer's own account` | needed | Wal Duany, “Neither Palaces nor Prisons: The Constitution of Order among the Nuer”, doctoral thesis, Indiana University, 1992 | not opened yet: asked for, point 11 |
   | `group/nuer` | `Academic consensus` or `Academic debate` | needed | Douglas Johnson, “Colonial policy and prophets: the 'Nuer settlement', 1929–1930”, Journal of the Anthropological Society of Oxford 10, 1979 | not opened yet: the journal's own page at anthro.web.ox.ac.uk |
   | `group/shilluk` | `Shilluk's own account` | needed | Texts on the past that Shilluk tellers gave to Diedrich Westermann, in “The Shilluk People”, 1912, with the tellers as Westermann names them | not opened yet: archive.org, item `shillukpeopleth00westgoog` |
   | `group/shilluk` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: E. E. Evans-Pritchard, “The Divine Kingship of the Shilluk of the Nilotic Sudan”, Cambridge University Press, 1948 | missing; the book is asked for, point 37 |
   | `group/azande` | `Azande's own account` | needed | E. E. Evans-Pritchard, “The Zande Trickster”, Clarendon Press, 1967 | not opened yet: asked for, point 38 |
   | `group/azande` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: E. E. Evans-Pritchard, “The Azande: History and Political Institutions”, Clarendon Press, 1971 | missing; the book is asked for, point 39 |
   | `group/fellata` | `Fellata's own account` | needed | – | missing: none known |
   | `group/fellata` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: ʿUmar al-Naqar, “The Pilgrimage Tradition in West Africa”, Khartoum University Press, 1972 | missing; the book is asked for, point 40 |

- **What is not in hand today,** by `proof.py sources`: 10 of 10 accounts, 10 needed and 0 wished. **Would wait today:** `group/dinka`, `group/nuer`, `group/shilluk`, `group/azande`, `group/fellata`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account as the first of the accounts.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that D-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (D-30a writes it, the other three find it); `ingest/own-manifest.jsonl`; `ingest/frames.json` for a record that D-04 made; `site/promises.json`, one line; `schema/sources.json` and what follows from it (“A new source”); `site/addresses.lock`.

## Steps

1. Branch `wo/D-30c-dinka-nuer-shilluk-azande-fellata` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-30c-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **The records.** Look in `data/group/` for each community. If D-04 made the record, its id stands. If not, write it by hand as the table has it. `label` is changed to the name that the community uses for itself when a source of its own shows another one; the `id` stays. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a region also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them a community gets no page, and no check says so. If the source says a `desc` or a `tie` otherwise, write what the source says.
3. **The pages:**

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | Its own label | Article |
   |---|---|---|---|---|---|---|
   | `group/dinka` | `people` | Dinka | A people of the White Nile and the land west of it, with a language of its own. | “The Dinka live along the White Nile and west of it.” | `Dinka's own account` | “Dinka people” |
   | `group/nuer` | `people` | Nuer | A people of the Sobat and the Bahr el Ghazal, with a language of its own. | “The Nuer live along the Sobat and the Bahr el Ghazal.” | `Nuer's own account` | “Nuer people” |
   | `group/shilluk` | `people` | Shilluk | A people of the west bank of the White Nile, whose kings had their seat at Kodok. | “The Shilluk live on the west bank of the White Nile around Kodok.” | `Shilluk's own account` | “Shilluk people” |
   | `group/azande` | `people` | Azande | A people of the far south-west, who also live in two other states. | “The Azande live in the far south-west and in two other states.” | `Azande's own account` | “Azande people” |
   | `group/fellata` | `people` | Fellata | People of West African descent, many of them Fula or Hausa, who live in the east, on the Blue Nile and in Darfur. | “Fellata live around Gedaref, on the Blue Nile and in Darfur.” | `Fellata's own account` | “Fula people” |

4. **The frame of each page:** `frame` is `people-and-faiths` for all; `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`: the own label of the table first, then `Academic consensus` when several scholars whom the page names agree, else `Academic debate`; `left_to_others`: `tribe`, `pagan`, and each name that others gave the community, as the opened source spells it (such a name stands only in the paragraph on the names, with who used it); `way_out`:

   | Record | `left_to_others` has also | `way_out` |
   |---|---|---|
   | `group/dinka` | nothing more | `area/south` |
   | `group/nuer` | nothing more | `area/south` |
   | `group/shilluk` | nothing more | `place/kodok` |
   | `group/azande` | nothing more | `area/south` |
   | `group/fellata` | nothing more; the page itself says who uses “Fellata” | `area/east` |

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
- The pages of the Dinka, the Nuer, the Shilluk and the Azande tell the time to 9 July 2011 and carry the sentence on that day.
- “Fellata” is a word that others gave and that many use today; the page says who uses it and which names (Fula, Hausa, Kanuri) people use for themselves. “Hausa people” is a page of its own only with a source of its own.
- A missionary's book is a source for words and dates, and not for what a people believes.
- The other peoples of the south that section 1 of the frames calls “the other peoples of the south” belong to D-53.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a people's name for itself differs from the name in every open source.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/dinka.md content/en/group/nuer.md content/en/group/shilluk.md content/en/group/azande.md content/en/group/fellata.md` piped to `wc -l` | 5, or fewer with one row each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/dinka.md content/en/group/nuer.md content/en/group/shilluk.md content/en/group/azande.md content/en/group/fellata.md` | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-30c-looked.md 5` | 0 open: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-30c-five.md 5 content/en/group/dinka.md content/en/group/nuer.md content/en/group/shilluk.md content/en/group/azande.md content/en/group/fellata.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: a page on the Nuer that cites a study of the prophets names Ngundeng and also those who disputed the prophet's word, when the study does. |
| `for p in group/dinka group/nuer group/shilluk group/azande group/fellata; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. Run this after the readers' lines. Where D-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: where each missing needed account was looked for, and with what result; a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
