# D-53 · Peoples that have no label yet

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09a; D-30d |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | one list; 27 peoples are known from the articles that were read for these orders. How many get a page is what step 3 finds |
| Second reader | yes: the list and each answer; then two fresh readers for every page |

## Goal

A Murle, a Berti or an Ingessana who looks for their people under “People” finds the name that they use. A people that has spoken in print has its page; for the others the museum says honestly that the page is not written yet.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.7, 2.15 and 2.25.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "tribe" as a rank; "pagan"; colour words used as rank.

- The peoples: in the south “Bari people”, “Murle people”, “Anuak people”, “Mundari people”, “Toposa people”, “Moru people”, “Lotuko people”, “Acholi people”, “Madi people”, “Didinga people”; in the east “Hadendoa”, “Bishari tribe”, “Amarar tribe”, “Beni-Amer people”, “Shukria clan”; on the Nile and between the rivers “Danagla”, “Mahas”, “Batahin”, “Abdallabi tribe”, “Ingessana people”, “Gumuz people”, “Uduk people”; in the west “Daju people”, “Berti people”, “Tunjur people”, “Tama people”, “Rizeigat”. And “Hausa people”, “Tigre people”, “Funj people”, the Misseriya and the Ngok Dinka, when a source of their own is there.
- **The rule, settled on 26 December 2026 for all museums:** a people with a published source of its own gets a label.
- Record class: `group`; example in the engine's `fixture/data/group/test-00.jsonl`. Files that this order writes: `ingest/selected/peoples.json` and its step; `content/en/group/<slug>.md`; `labels` and `frames` of `schema/perspectives.json`; the line of labels in section 1 of `docs/engineering/05-editorial-frames.md`; `ingest/own-manifest.jsonl`.

## Steps

1. Branch `wo/D-53-peoples-without-a-label` from `main`. Write the list into `docs/work-orders/proof/D-53-peoples.md`, one row each: every people that a source of the harvest names as living in this land (in the south: to 2011), with the name that it uses for itself, the source of that name, number and counter where one exists, and last the answer of step 3 with its proof.
2. Make a `group` record for each by “Records by hand”: `id` `group/<the name in small letters, with hyphens>`, `kind` `people`, `label` the name of the list, `desc` “A people of <the place that the source names>.”, names, places, language, sources, and **`tie`**, the sentence of its source that says where the people live, with that source in `x.s.tie`. `/people/` then prints “Its page is not written yet.” behind the name (D-66).
3. **Look first.** For each people without a source of its own in the harvest, look where “A framed page”, step 4, says, before the answer is no, and write where into the column before the last. Then, for each people, answer one question, with the page that proves it: **has it a published source of its own?** That is a book, an article, a site or a recording whose author, or whose named speaker, says that they belong to the people, and which speaks about it. A grammar, a word list, a Bible of a mission or a book by an outsider is none.
4. The second reader checks the list and each answer. Repair.
5. **For each people with yes:** its row names the exact document of its own account (author or society, title, date, address) and that of the academic account; both are needed, and a people with only one of them is a no. Then add `<People>'s own account` to `labels` of `schema/perspectives.json`, and the people's name to the line `<Community>'s own account` in section 1 of the frames, in the same pull request, so that both lists are one. The line there ends with “and the other peoples of the south (to 2011)”: a people of the south is covered already. Write the frame as D-30a says (`frame` `people-and-faiths`, kind D, the own label first, the same `left_to_others`, the way out to the direction in which the people live) and the page: 400 to 700 words, five citations.
6. Two fresh readers for each page, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”; the lines into `content/reviews/pages.json`; build, `addresses:lock`.
7. **For each people with no** the record and the sentence stay. Ask `ground-work` once for a source of their own, with the list.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- One line of a record says where the people live and which language they speak. No origin, no rank, no word of a census writer or a traveller.
- Nobody is put into a people by their name or their place of birth.
- A people of the south is told to 9 July 2011.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a group says of itself that it is no people but a branch of another: write both statements and ask.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-53-peoples.md 27` | 0 open: each has its answer, yes or no, with the page that proves it |
| `grep -c '"id": *"group/' ingest/selected/peoples.json` | the number of rows of that table, less those whose record D-04 made |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass; no page of this order is unread |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 <the texts of this order>` | nothing is outside |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-53-five.md 5 <the texts of this order>` | 0 open: 5 rows for each page, one for each test of “A framed page”, step 13. Test 5: a Murle singer who is known only through a collector's book is given as “sung to” the collector, with the page |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the list with its answers; the message to `ground-work`.
