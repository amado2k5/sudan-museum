# D-30b · Fur, Masalit, Zaghawa, Nuba, Kababish and Baggara

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-30a |
| May run beside | every other order of group B but D-30a to D-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 6 pages, each page of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account first and the academic view beside it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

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
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that D-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (D-30a writes it, the other three find it); `ingest/own-manifest.jsonl`; `site/addresses.lock`.

## Steps

1. Branch `wo/D-30b-fur-masalit-zaghawa-nuba-kababish-baggara` from `main`. Look in `data/group/` for each community. If D-04 made the record, its id stands. If not, write it by hand with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a region also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them a community gets no page, and no check says so. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Title in the English Wikipedia | `tie`, to be read in a source |
   |---|---|---|---|
   | Fur | `fur` | “Fur people” | “The Fur live around Jebel Marra.” |
   | Masalit | `masalit` | “Masalit people” | “The Masalit live around Geneina and in Chad.” |
   | Zaghawa | `zaghawa` | “Zaghawa people” | “The Zaghawa live in the north of Darfur and in Chad.” |
   | Nuba | `nuba` | “Nuba peoples” | “The Nuba peoples live in the hills of South Kordofan.” |
   | the Arab peoples of Kordofan: Kababish | `kababish` | “Kababish tribe” | “The Kababish keep camels in the north of Kordofan.” |
   | the Arab peoples of Darfur and Kordofan: Baggara | `baggara` | “Baggara Arabs” | “The Baggara keep cattle in the south of Kordofan and Darfur.” |

3. **The frame of each page:** `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`: `<Community>'s own account` first, then `Academic consensus` or `Academic debate`; `left_to_others`: the names given by others; `way_out`: a place where the community lives, or its language.
4. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made), without a heading that says what the sources agree on; “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; the academic account beside it; the names that others gave, with who used them; the way out.
5. **When no source of the community's own is in the harvest or on an open page,** the page is not published (“A framed page”, step 4). Look first in this order: the harvest; a society, council, club or church of the community that has a public page; a printed book by a member with a free text. Send what is missing to `ground-work`. `/people/` then prints “Its page is not written yet.” behind the name (D-66).
6. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then build and `addresses:lock`.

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
- “Janjaweed” is a word that a row leaves to others. It stands in no page of this order.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only open source of a community's own is a statement of an armed movement: it does not carry the account.

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/*.md` piped to `wc -l` | 11 (the texts of the orders before are among them), or fewer with one row each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-30b-five.md 30` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a scholar on where the Zaghawa language belongs is told to the end, with the main reason first. |
| `for p in group/fur group/masalit group/zaghawa group/nuba group/kababish group/baggara; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. Run this after the readers' lines. Where D-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
