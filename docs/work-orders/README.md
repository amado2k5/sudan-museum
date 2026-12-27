# The work orders of The Confluence, the museum of Sudan

This folder holds 59 work orders that turn the thin slice into the whole museum: 10 for its foundation (A), 44 for its content (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

**The harvest of Sudan had not started on 26 December 2026.** D-01, and D-66 and D-09a after it, can be done before the harvest. D-02 to D-09 wait until the state is GROWING or FINAL. Every order of
group B waits for D-09, but for two: D-66 needs D-01 alone, and D-60 needs D-02, D-04 and D-66. The three private lists stand in their folder before phase B starts. Numbers of records in these orders are therefore estimates, and each says so.

## All orders, in the order of work

“Needs” names orders of this folder (D), orders of the engine (E), and answers. The full
wording stands in the head of each order.

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| D-01 | [The base lists](D-01-base-lists.md) | the thin slice (merged); no harvest | nothing; D-66 comes after it | Sonnet | no | 14 rings, 5 directions, 15 holders, 28 sources; 47 files of the slice (counted with … |
| D-02 | [Places: the gazetteer](D-02-places.md) | D-01, E-01, E-09, the outline of the states, the state GROWING or FINAL | D-08 | Sonnet | no | not measured: Sudan has no harvest yet. Estimated 1,000 to 3,000 records, from rule A in … |
| D-03 | [islam.museum's records of this land](D-03-islam-museum-records.md) | D-02, E-02, the state GROWING or FINAL | D-08 | Haiku | no | estimated: 50 to 700 records, from the counts of `contracts/im.md`, section 8 (472, 1,085, … |
| D-04 | [States, rulers, persons, events and works](D-04-states-rulers-persons.md) | D-03, E-03, the state GROWING or FINAL | D-08 | Sonnet | yes | not measured: no harvest yet. Estimated 3,000 to 12,000 records, with `max_records` 80000 … |
| D-05 | [Objects from the open collections](D-05-objects.md) | D-04, E-13, the state GROWING or FINAL | D-08 | Sonnet | yes | not measured: `contracts/objects.md`, line 45, says that Sudan has no lines yet. Estimated … |
| D-06 | [Pictures](D-06-pictures.md) | D-05, E-14, the state GROWING or FINAL | D-07, D-08 | Sonnet for the import; Opus for every look | yes | not measured: no harvest yet |
| D-07 | [Roads and crossings](D-07-routes.md) | D-02, E-12, the state GROWING or FINAL | D-03 to D-06 | Sonnet | no | 9 routes by hand (the list of “Steps”) |
| D-08 | [The library: books, articles, inscriptions](D-08-library.md) | D-01, E-10, E-11, the state GROWING or FINAL | D-02 to D-07 | Sonnet | no | not measured: no harvest yet. The slice has 10 sources; the orders of group B name about 50 … |
| D-09 | [Flags, gaps, and the sharing out of the accounts](D-09-flags-and-gaps.md) | D-03 to D-08, the state GROWING or FINAL | nothing | Sonnet; the second reader Opus | yes | every record of `data/`, counted with `cat data/*/*.jsonl` piped to `wc -l`. The slice has … |
| D-09a | [Open sources for the framed pages](D-09a-open-sources-for-the-framed-pages.md) | D-01 | every other order of group A: it reads the harvest and the web, and changes no record. It … | Opus | yes | 53 pages with 107 needed accounts that are not in hand; at most 20 minutes a page, so 18 … |
| D-10 | [Ring 1: The first people and the first potters](D-10-first-people.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 5 to 15 accounts, from 8 names. The exact number of accounts is the row count of … |
| D-11 | [Ring 2: Before Kerma: the A-Group and its neighbours](D-11-before-kerma.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 5 to 12 accounts, from 6 names. The exact number of accounts is the row count of … |
| D-12 | [Ring 3: Kerma and its neighbours](D-12-kerma.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 12 to 25 accounts, from 13 names. The exact number of accounts is the row count … |
| D-13 | [Ring 4: Under the kings of Egypt](D-13-under-the-kings-of-egypt.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 12 to 25 accounts, from 15 names. The exact number of accounts is the row count … |
| D-14 | [Ring 5: After the New Kingdom: the centuries with few written records](D-14-after-the-new-kingdom.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 3 to 8 accounts, from 4 names; the thinnest ring. The exact number of accounts … |
| D-15 | [Ring 6: Kush at Napata](D-15-kush-at-napata.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 25 to 40 accounts, from 27 names. The exact number of accounts is the row count … |
| D-16 | [Ring 7: Kush at Meroe](D-16-kush-at-meroe.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 30 to 45 accounts, from 29 names; the richest ring before the Christian … |
| D-17 | [Ring 8: After Meroe](D-17-after-meroe.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 8 to 18 accounts, from 11 names. The exact number of accounts is the row count … |
| D-18 | [Ring 9: The Christian kingdoms: Nobadia, Makuria, Alwa](D-18-christian-kingdoms.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | the text of the slice (counted with `proof.py words`) is widened; estimated: 20 to 35 … |
| D-19 | [Ring 10: The sultanates: the Funj at Sennar, Darfur, Taqali](D-19-sultanates.md) | D-09 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | no | estimated: 25 to 40 accounts, from 23 names. The exact number of accounts is the row count … |
| D-19a | [Ring 11: Turkish and Egyptian rule](D-19a-turkish-and-egyptian-rule.md) | D-09; D-50a | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | yes | one text of 300 to 600 words, and estimated 12 to 25 accounts, from 15 names. The exact … |
| D-19b | [Ring 12: The Mahdist state](D-19b-mahdist-state.md) | D-09; D-50a | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | yes | one text of 300 to 600 words, and estimated 10 to 20 accounts, from 14 names. The exact … |
| D-19c | [Ring 13: British and Egyptian rule](D-19c-british-and-egyptian-rule.md) | D-09; D-50b | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | yes | one text of 300 to 600 words, and estimated 15 to 25 accounts, from 20 names. The exact … |
| D-19d | [Ring 14: The Republic](D-19d-republic.md) | D-09; D-50b; D-50c; D-51; D-52 | every other order of group B; it shares `ingest/own-manifest.jsonl`, … | Opus | yes | one text of 300 to 600 words, and estimated 15 to 30 accounts, from 18 names. The exact … |
| D-20 | [The direction: Toward the north](D-20-north.md) | D-09 | every other order of group B; it shares `ingest/places.json`, … | Opus | no | estimated: 35 to 50 accounts of places, from 27 names. The exact number of accounts is the … |
| D-21 | [The direction: Toward the east](D-21-east.md) | D-09 | every other order of group B; it shares `ingest/places.json`, … | Opus | no | estimated: 25 to 40 accounts of places, from 16 names. The exact number of accounts is the … |
| D-22 | [The direction: Toward the land between the Niles](D-22-between-the-niles.md) | D-09 | every other order of group B; it shares `ingest/places.json`, … | Opus | no | estimated: 25 to 40 accounts of places, from 17 names. The exact number of accounts is the … |
| D-23 | [The direction: Toward the south, to 9 July 2011](D-23-south.md) | D-09 | every other order of group B; it shares `ingest/places.json`, … | Opus | no | estimated: 20 to 35 accounts of places, from 20 names. The exact number of accounts is the … |
| D-24 | [The direction: Toward the west](D-24-west.md) | D-09 | every other order of group B; it shares `ingest/places.json`, … | Opus | no | estimated: 30 to 45 accounts of places, from 17 names. The exact number of accounts is the … |
| D-30a | [Beja, Nubian, Rashaida, Ja'alin and Shaigiya](D-30a-beja-nubians-rashaida-jaalin-shaigiya.md) | D-09; D-09a; D-66 for the form of a page whose own account stands first | every other order of group B but D-30a to D-30d: these four run one after the other, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 5 pages and 1 card, each page of 400 to 700 words and at least 5 citations. Counted from … |
| D-30b | [Fur, Masalit, Zaghawa, Nuba, Kababish and Baggara](D-30b-fur-masalit-zaghawa-nuba-kababish-baggara.md) | D-09; D-09a; D-30a | every other order of group B but D-30a to D-30d: these four run one after the other, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 6 pages, each page of 400 to 700 words and at least 5 citations. Counted from the list of … |
| D-30c | [Dinka, Nuer, Shilluk, Azande (to 2011) and Fellata](D-30c-dinka-nuer-shilluk-azande-fellata.md) | D-09; D-09a; D-30b | every other order of group B but D-30a to D-30d: these four run one after the other, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 5 pages, each page of 400 to 700 words and at least 5 citations. Counted from the list of … |
| D-30d | [Copt, Greek, Jewish, the Ansar and the Khatmiyya](D-30d-copts-greeks-jews-ansar-khatmiyya.md) | D-09; D-09a; D-30c | every other order of group B but D-30a to D-30d: these four run one after the other, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 5 pages, each page of 400 to 700 words and at least 5 citations. Counted from the list of … |
| D-31 | [Languages and scripts](D-31-languages-and-scripts.md) | D-08; D-09 | every other order of group B; it shares `ingest/order.json`, `museum.json` (`scripts` … | Opus for the texts; Sonnet for the records | no | 17 pages: 12 languages and 5 scripts. 16 are new, and Old Nubian is widened from 90 words. … |
| D-40 | [Stories: the choice of the next nineteen](D-40-stories.md) | D-09; D-07 for the roads | every other order of group B; it shares `site/addresses.lock` (“Files that several orders … | Opus | no | 30 candidates, 19 of them chosen; the floor of `museum.json` is 20 stories, and the slice … |
| D-40a | [Stories 1 to 6](D-40a-stories-1-to-6.md) | D-40 | every other order of group B, the other two orders of stories among them; it shares … | Opus | no | six stories of 600 to 1,200 words, each with five to eight parts |
| D-40b | [Stories 7 to 12](D-40b-stories-7-to-12.md) | D-40 | every other order of group B, the other two orders of stories among them; it shares … | Opus | no | six stories of 600 to 1,200 words, each with five to eight parts |
| D-40c | [Stories 13 to 19](D-40c-stories-13-to-19.md) | D-40 | every other order of group B, the other two orders of stories among them; it shares … | Opus | no | seven stories of 600 to 1,200 words, each with five to eight parts |
| D-50a | [The slave trade and Turkish and Egyptian rule; the Mahdi and the Mahdist state](D-50a-slave-trade-and-the-mahdist-state.md) | D-09; D-09a; D-66 for the quiet dress | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 4 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. … |
| D-50b | [British and Egyptian rule; the drowning of Wadi Halfa and Nubia in 1964](D-50b-british-and-egyptian-rule-and-wadi-halfa.md) | D-09; D-09a; D-66 for the quiet dress | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 3 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted … |
| D-50c | [The wars in the south and the famines; the abductions; the protests; the laws of September 1983](D-50c-wars-in-the-south-abductions-protests-and-the-laws-of-1983.md) | D-09; D-09a; D-66 for the quiet dress | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 9 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted … |
| D-51 | [The separation of South Sudan, Abyei, the Hala'ib Triangle and Bir Tawil, al-Fashaga](D-51-the-line-of-2011-and-the-borders.md) | D-09; D-09a; D-66 for the quiet dress | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 4 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. … |
| D-52 | [The government of 1989 to 2019; Darfur since 2003; the war since 15 April 2023; the National Museum](D-52-since-2003-and-the-war-since-2023.md) | D-09; D-09a; D-66 for the quiet dress | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 4 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. … |
| D-53 | [Peoples that have no label yet](D-53-peoples-without-a-label.md) | D-09a; D-30d | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | one list; 27 peoples are known from the articles that were read for these orders. How many … |
| D-54a | [The kings of Kush who ruled Egypt; the coming of Christianity](D-54a-kings-of-kush-in-egypt-and-the-coming-of-christianity.md) | D-09; D-09a | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 2 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. … |
| D-54b | [The coming of Islam to Nubia; the first Funj king; the saints of the Nile](D-54b-the-coming-of-islam-the-funj-and-the-saints-of-the-nile.md) | D-09; D-09a | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 3 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. … |
| D-55 | [The gold of Queen Amanishakheto; the finds of Kerma; the wall paintings of Faras; human remains](D-55-the-gold-of-amanishakheto-kerma-faras-and-remains.md) | D-09; D-09a | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, … | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read | yes | 4 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. … |
| D-60 | [The maps](D-60-maps.md) | D-02, D-04, D-66, E-09, E-15, extract and terrain | every other order of groups A and B after D-04 and D-66; it changes one key, `geop`, in … | Sonnet | yes | frame `[21.5, 3, 39, 23.5]`, zooms 4 to 12; the number of tiles comes from the plan of the … |
| D-61 | [Search](D-61-search.md) | D-09, D-31 | every other order of group B; it changes `schema/search.json` and … | Sonnet | no | 50 guides, 12 typed queries and 40 known people (`floors` of `museum.json`), and a list of … |
| D-62 | [The graph](D-62-graph.md) | D-09 | every other order of group B | Haiku | no | the number of records after D-09; limits 170,000 nodes and 340,000 relations (85% is … |
| D-63 | [The landing pages and the coil](D-63-landing-pages-and-home.md) | D-10 to D-19d, D-20 to D-24, D-66 | D-50a to D-55, D-61, D-62, D-64 | Opus for the words; Sonnet for the templates | no | the first page and the landing pages of sections 2.1, 2.2, 2.5, 2.7 to 2.9 and 2.27, and 70 … |
| D-64 | [The pages about the museum](D-64-pages-about-the-museum.md) | D-06, D-08, D-09, D-60 | every other order of group B but D-66, which also writes `site/templates/tools.ts`: whoever … | Opus; the reader Opus | yes | 9 pages, whose texts stand in `site/templates/tools.ts`; counted with … |
| D-65 | [The lines of the 18 states](D-65-lines-of-the-states.md) | D-02, D-05, D-09 | every other order of group B; no other order of this group writes `ingest/unit-lines.json` | Opus; the reader Sonnet | yes | 18 states by 14 rings: 252 entries, counted from `units` of `schema/admin.json` as D-02 … |
| D-66 | [The forms of pages that the slice lacks](D-66-page-forms.md) | D-01 | every order of groups A and B but D-63 and D-64, which write the same templates: whoever … | Opus | yes | six forms, counted from the information architecture against the slice's templates (the … |
| D-70 | [Every screen and every reader](D-70-every-screen-and-every-reader.md) | all of group B | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | seven screens by two themes by 36 pages: 504 looks, and the whole site by `check:browser` |
| D-71 | [Ready to open](D-71-ready-to-open.md) | D-70 | nothing | Sonnet; the reader Opus | yes | 8 journeys, 5 workflows, one list of launch checks |
| D-72 | [After the founder's first deploy](D-72-after-the-first-deploy.md) | D-71, the first deploy | D-81 | Sonnet | no | one deploy; a second one of at most 50 changed files |
| D-80 | [The final import](D-80-final-import.md) | D-09, D-65, the state FINAL; for its last step the orders that fill the floors | D-70 to D-72 wait for it when it starts first; else nothing | Sonnet; Opus for the looks and the reader | yes | the difference between the count of that day and the counts in the pull requests of D-02 to … |
| D-81 | [A second language, proved on ten pages](D-81-second-language.md) | D-63; question 1 of the README | D-72; D-80 | Opus; the reader Opus, and a person who speaks the language if the founder names one | yes | 10 pages and the strings of `site/strings/en.json` (285 on 26 December 2026, counted with … |

## What can run at the same time

- **First D-01, then D-66,** which reads its files. Both can be done before the harvest starts.
- **Then D-02,** which writes the outline of the country before it imports a place; beside it **D-08**, as soon as E-10 and E-11 are merged. **D-07** follows D-02 and may run beside D-03 to D-06.
- **D-03, D-04, D-05 and D-06 run one after the other,** because each reads the records of the one before. They and D-02, D-07 and D-08 all write
  `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json`: whoever merges second runs the import again on the new `main`.
- **D-09 stands alone** but for D-09a, which changes no record. Nobody writes an account before D-09 is merged.
- **D-09a may begin after D-01** and run beside every other order of group A. Every order on a framed page needs it.
- **After D-09 the orders of rings, directions, communities, languages and frames may run beside each other.** Each touches only its own texts.
  “Files that several orders write” names what they share. Merge `main` before the pull request.
- **D-30a, D-30b, D-30c and D-30d run one after the other:** all four write `ingest/selected/communities.json`. D-53 follows them.
- **Good first orders of group B:** D-18 (the slice is its base), D-20 (the most records), D-16, D-30a (the example page of kind D), D-51 (its words stand on two directions and every map).
- **D-19a and D-19b need D-50a, D-19c needs D-50b, D-19d needs D-50b to D-52:** their texts lead to those pages.
- **D-60 may begin after D-04 and D-66,** as soon as E-09 and E-15 are merged.
- **Best after others:** D-40a to D-40c after D-40, D-63 after all rings and directions, D-64 after D-60, D-65 as late as it can, because
  every record that comes after it can turn a “none” into a line.
- **D-70, D-71 and D-72 stand at the end, one after the other.** D-80 runs when the harvest is FINAL and D-65 is merged, but not while D-70 or D-71 is open.
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Two questions, each with the advice of these orders beside it. The founder's decisions of 26 December 2026 are not asked again; the nine sentences of section 4 of the frames and the name of the Rapid Support Forces are among them.
Until an answer is there, the stricter reading holds, as each row says.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | Which language comes first after English? | (a) Arabic: the advice of these orders. (b) Nobiin or Beja, for a few pages. (c) None before the museum has been open for some months. | D-81 | English alone; every name in its own tongues. |
| 2 | May anybody write to an institution or a community: the holders of the gold and of the paintings of Faras, Sudan's own museum service, Nubian and Beja societies, the archive “Tales of Jewish Sudan”? Any contact is the founder's. | (a) The founder writes, from a list that D-55 and D-30a to D-30d hand over. (b) The founder writes to communities only. (c) Nobody writes. | nothing; the orders go on | Nobody writes to anybody. Open pages are read and cited. |

**Settled by the lead on 26 and 27 December 2026, and written into the orders:** the four rings from Turkish and Egyptian rule to the Republic each have a text of 300 to 600 words, read by two
readers (D-19a to D-19d); the page on Wadi Halfa and Nubia in 1964 is of the kind A, with the Nubian account after the scholars and the states, and the Nubians' own page is of the kind D (D-50b, D-30a);
the map reaches 3° north, draws no border, and has the line of 9 July 2011 as an overlay that is off at first (D-60); the Hala'ib Triangle, Bir Tawil, Abyei and al-Fashaga get no line on any map, also not as an overlay: the notes stand under the map, and the page tells the lines in words (decision E30 of the engine); the order of the accounts for the kinds D, E, F and G, as the rows of the frames have it; the stories are
chosen by count (D-40); a people with a published source of its own gets a label (D-53).

**Decided in these orders, for the lead to look at:** the line between the directions is the line between states, with the Butana in the east (D-02); the chief place of a direction
is the seat of a state of that direction, or its chief port (D-01); Darfur's sultans stand in ring 10 until 1916 (D-01).

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

Phase B starts when the engine has its first version and `museum.json` of every museum names it. Then:

```sh
npm run engine
```

It puts the engine into `.engine`, which git ignores. If it stops, stop and tell: write what it printed into the pull request or into `docs/work-orders/QUESTIONS.md`, and take no other way to
the engine. The version in `museum.json` is moved by the lead for all museums together: no order changes it. `museum <command>` in an order means `node .engine/bin/museum.ts <command>`, and
`<today>` in a command is the day as 2027-01-05.

### Work folders

Every command that imports needs these. `<id>` is the order's id in small letters, for example `d-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/sudan
export MUSEUM_RAW=/Volumes/LaCie/sudan-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/sudan/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there.
- `MUSEUM_OWN_RAW` holds the 47 files that `ingest/own-manifest.jsonl` names. They are there; order D-01 checks them.
- `MUSEUM_PRIVATE` is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 60 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/sudan-museum-raw
```

On 26 December 2026 there was nothing to count: the harvest of Sudan had not started. The first order that runs writes the table here, with the day.

**Counted on 27 December 2026** (state of the harvest: RUNNING), 2170 paths:

| paths | source | kind | licence class |
|---|---|---|---|
| 5 | african-storybook | file | cc-by |
| 7 | african-storybook | file | read-only |
| 1 | aic | metadata | cc0 |
| 1 | al-thurayya | file | cc-by |
| 1 | apcz.umk.pl | article | cc-by |
| 1 | awmc | file | odbl |
| 10 | cleveland | image | cc0 |
| 10 | cleveland | metadata | cc0 |
| 3 | constitute | file | read-only |
| 415 | copernicus-dem | elevation | copernicus |
| 2 | dx.plos.org | article | cc-by |
| 1 | e-journal.unas.ac.id | article | cc-by |
| 42 | esa-worldcover | file | cc-by |
| 6 | geoboundaries | file | cc-by |
| 6 | google-fonts | file | ofl |
| 1 | ground-work-index | entities | cc0 |
| 46 | ground-work-index | index | cc0 |
| 2 | ground-work-index | index | odbl |
| 24 | hdx | dataset-file | cc-by |
| 2 | hdx | dataset-file | cc-by-sa |
| 8 | hdx | dataset-file | odbl |
| 1 | hdx | dataset-file | us-gov |
| 7 | hdx | metadata | cc-by |
| 1 | hdx | metadata | cc-by-sa |
| 4 | hdx | metadata | odbl |
| 1 | hdx | metadata | us-gov |
| 1 | isprs-archives.copernicus.org | article | cc-by |
| 1 | jhsonline.org | article | cc-by |
| 3 | journals.openedition.org | article | cc-by-sa |
| 3 | journals.sub.uni-hamburg.de | article | cc-by-sa |
| 1 | journals.uclpress.co.uk | article | cc-by |
| 1 | journals.uhk.cz | article | cc-by-sa |
| 1 | journals.uj.ac.za | article | cc-by |
| 1 | jwsr.pitt.edu | article | cc-by |
| 1 | letterkunde.africa | article | cc-by-sa |
| 81 | met | image | cc0 |
| 84 | met | metadata | cc0 |
| 18 | mia | metadata | cc0 |
| 8 | natural-earth | file | pd |
| 1 | ojs.cvut.cz | article | cc-by |
| 5 | pa-x | file | read-only |
| 25 | pam-journal.pl | article | cc-by |
| 1 | penn-museum | dataset-file | cc-by |
| 1 | periodo | file | cc0 |
| 4 | pleiades | file | cc-by |
| 34 | pmc | article-json | cc-by |
| 34 | pmc | article-pdf | cc-by |
| 34 | pmc | article-xml | cc-by |
| 1 | riaa | file | read-only |
| 9 | rijksmuseum | metadata | cc0 |
| 11 | smithsonian | metadata | cc0 |
| 480 | sudan-and-nubia | article | read-only |
| 5 | udhr-xml | file | read-only |
| 9 | unicode | file | unicode |
| 1 | unts | file | read-only |
| 2 | walters | dump | cc0 |
| 6 | walters | metadata | cc0 |
| 261 | wellcome | metadata | cc0 |
| 100 | wikidata | entities | cc0 |
| 3 | wikidata | entities-extra | cc0 |
| 94 | wikisource | html | pd |
| 94 | wikisource | wikitext | pd |
| 2 | world-bank | file | cc-by |
| 2 | www.frontiersin.org | article | cc-by |
| 1 | www.glossa-journal.org | article | cc-by |
| 4 | www.mdpi.com | article | cc-by |
| 11 | wydawnictwo.pan.pl | article | cc-by |
| 36 | zenodo | dataset-file | cc-by |
| 13 | zenodo | dataset-file | cc0 |
| 26 | zenodo | dataset-file | read-only |
| 22 | zenodo | metadata | cc-by |
| 13 | zenodo | metadata | cc0 |
| 13 | zenodo | metadata | read-only |

### The shared subjects

`registry/subjects.json` of the engine lists the records that `check:launch` asks of this museum. These are all of them, counted on 26 December 2026: 20. An order never makes a record of
one of these subjects under another id. A museum that is not the home writes a short record with the key `own` and no account: the page is that of the home.

| Record | Home | `own` in this museum | Order that makes it |
|---|---|---|---|
| `state/kerma` | this museum | no key | D-04 |
| `state/kush` | this museum | no key | D-04 |
| `state/nobadia` | this museum | no key | D-04 |
| `state/makuria` | this museum | no key | the slice; D-04 keeps it |
| `state/alwa` | this museum | no key | D-04 |
| `state/funj-sultanate` | this museum | no key | D-04 |
| `state/darfur-sultanate` | this museum | no key | D-04 |
| `state/mahdist-state` | this museum | no key | D-04; its page D-50a |
| `state/anglo-egyptian-sudan` | this museum | no key | D-04; its page D-50b |
| `route/sudan-pilgrim-road` | this museum | no key | D-07 |
| `topic/meroitic` | this museum | no key | D-31 |
| `topic/old-nubian` | this museum | no key | the slice; D-31 widens its text |
| `state/roman-empire` | none: each museum tells its own part | no key | D-04, list `shared` |
| `state/abbasid-caliphate` | iraq | `own: "iraq"` | D-04, list `shared` |
| `state/mamluk-sultanate` | egypt | `own: "egypt"` | D-04, list `shared` |
| `state/ottoman-empire` | turkey | `own: "turkey"` | D-04, list `shared` |
| `state/muhammad-ali-dynasty` | egypt | `own: "egypt"` | D-04, list `shared` |
| `topic/hadrami-diaspora` | yemen | `own: "yemen"` | D-04, list `shared` |
| `topic/arabic-script` | islam.museum | `own: "im"` | D-03 when the import brings it, else D-31 |
| `route/central-sahara-roads` | algeria | `own: "algeria"` | D-07 |

### Read the state first

```sh
grep -n -i sudan /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

On 26 December 2026 the row said **NOT STARTED**. An order that needs records or sources of the harvest runs when the row says GROWING, FINAL or HANDED OVER.
Write the state, the day and the count of paths at the head of the pull request. When a source that the order names has
no line yet, import what is there, list the source under "Not here yet" in the pull request, and send the request of the
order to `ground-work`. The rest comes with D-80.

### Names in these orders

A name between “ ” after “must have a page” is the title of an article of the English Wikipedia. Each title was seen on 26 December 2026 as a live link or an opened article; a Q number
stands beside it where the article's own page gave it. So:

- The title finds the record, and it is not the museum's name for it. The museum says Meroe where a title says “Meroë”, and never uses a title's “coup”, “revolution” or “massacre” as its own word.
- D-04 writes `docs/work-orders/names.md`: title, Q number, record. `proof.py names <order>` reads it.
- No Q number is typed from memory. A state, a place, a monument, an event or a work without a record gets its row in `docs/work-orders/QUESTIONS.md`.
- **Persons without a record are one number, everywhere.** No table, question, report, proof or pull request names one, or puts a reason, a number or a label beside one. The engine leaves out whom it must.
- **The id of an imported record** in an order is the one that is expected. The importer makes it from the label of the item: take it from the first plan, or from `docs/work-orders/names.md`, and where it differs, that one holds.

**The topics of an order are topics, not facts.** “Its topics” says what to look for. What no opened source says is not written, and the pull request names it.

### The books that these orders name

The orders name the works below by author and year. **They were named from general knowledge when the orders were written. None was opened, and none was in a harvest.** So:

1. D-08 looks for each, with its title page. The title page wins over the words here: author, title, year, volume.
2. Look in `docs/work-orders/books-by-order.md` first, then in the manifests of `$MUSEUM_RAW`.
3. If a book is not in the harvest, read the single pages that the text needs at a library that shows them freely, after its `robots.txt`, and cite them by the printed page. The page that was opened
   gets its line in `ingest/own-manifest.jsonl` and its file in `MUSEUM_OWN_RAW`, as “Records by hand” says. Never fetch a whole book.
4. A whole book is asked of `ground-work`. **No order waits for one book alone.** A sentence that only that book carries is left out, and the pull request names it.
5. A document of a court or a state that an order names by its number or its day is looked up by it and read before it is cited. If the number leads elsewhere, the order is wrong and the document is right. For papers of the United Nations and UNESCO the next passage holds.

| Work | Orders |
|---|---|
| Baker, Ismailïa, 1874 | D-19a, D-23, D-50a |
| Breasted, Ancient Records of Egypt, 5 volumes, 1906 | D-07, D-12 to D-15, D-54a |
| Breasted, The Monuments of Sudanese Nubia, 1908 | D-13 |
| Browne, Travels in Africa, Egypt, and Syria, 1799 | D-07, D-19, D-24, D-30b |
| Bruce, Travels to Discover the Source of the Nile, volume 4, 1790 | D-19, D-22, D-54b |
| Budge, The Egyptian Sudan, 1907; Annals of Nubian Kings, 1912 | D-15, D-16, D-54a |
| Cailliaud, Voyage à Méroé, 1826 | D-16, D-19, D-22 |
| Churchill, The River War, 1899 | D-50a |
| Crowfoot, The Island of Meroe, 1911 | D-16, D-21 |
| Ferlini, the report on his digging, 1837 and 1838 | D-55 |
| Garstang, Meroe, the City of the Ethiopians, 1911 | D-16: the author died in 1956, so no plate before 2027 |
| Gleichen, The Anglo-Egyptian Sudan, 2 volumes, 1905 | D-07, D-19c, D-20 to D-24 |
| Griffith, Karanog, 1911; Meroitic Inscriptions, 1911 and 1912; The Nubian Texts of the Christian Period, 1913; Oxford Excavations in Nubia, 1921 to 1923 | D-15, D-16, D-18, D-31, D-54a |
| Herodotus, Strabo, Pliny and Procopius in free translations | D-15 to D-17, D-54a |
| Hoskins, Travels in Ethiopia, 1835 | D-19a, D-20 |
| Lepsius, Letters from Egypt, Ethiopia, and the Peninsula of Sinai, 1853 | D-19a |
| Lyons, The Physiography of the River Nile and its Basin, 1906 | D-23 |
| MacMichael, The Tribes of Northern and Central Kordofan, 1912; A History of the Arabs in the Sudan, 1922 | D-19, D-24, D-30a, D-30b, D-54b |
| Nachtigal, Sahara and Sudan, in a free edition | D-24 |
| Neufeld, A Prisoner of the Khaleefa, 1899; Ohrwalder, Ten Years' Captivity, 1892; Slatin, Fire and Sword in the Sudan, 1896 | D-19b, D-50a |
| Reinisch, Die Nuba-Sprache, 1879; Wörterbuch der Beḍauye-Sprache, 1895 | D-31 |
| Reisner, The Archaeological Survey of Nubia, 1910; Excavations at Kerma, 1923; articles on el-Kurru and Nuri, 1918 to 1921 | D-11, D-12, D-14, D-15, D-55 |
| Schweinfurth, The Heart of Africa, 1874 | D-19a, D-23, D-50a |
| Westermann, The Shilluk People, 1912; The Nuer Language, 1912 | D-30c, D-31 |
| Woolley and Randall-MacIver, Karanog, 1910 | D-17 |

### The south

The museum tells the south to 9 July 2011. The importer of places gives no direction to a place outside today's Sudan, so D-02 makes these places from the list `ingest/selected/south.json`, each with
`in_area` to `area/south`. The sentence “South Sudan became independent on 9 July 2011. This museum tells its history to that day and no further.” stands on each of them, on each people of the south,
on `/toward/south/`, and in the south of the ring of the Republic. No fact, office or count after that day is written.

### The papers of the United Nations and UNESCO

`documents.un.org`, `un.org`, `undocs.org` and `whc.unesco.org` are closed to our programs, with their subdomains, and so are `www.unesco.org` and `unesdoc.unesco.org`: their `robots.txt` names our reader.
The founder saves the papers by hand, from a list that the ground-work session keeps. So:

1. **Ask by number.** The order's table names each paper by its number. Send the numbers to `ground-work` once, as “Ask the ground work” says. The numbers were written from general knowledge:
   if one leads to another paper, the order is wrong and the paper is right.
2. **Nobody waits.** The page is written, read and merged with what can be read. The table says what it tells without each paper.
3. **Another open source may carry a finding,** when it prints the paper's own words: a court, a state, an open study, or an open page of an agency (`www.ohchr.org`, `www.unhcr.org`, `reliefweb.int`). The page
   then names both: “<paper, number and paragraph>, as <source> prints it”. A newspaper that sums a paper up is no such source.
4. **The label `Finding of <body>`** stands on a page only when the body's own words were read, in the paper or by rule 3. Else it is left out of `labels` of the frame.
5. **The closing part of the page names the gap,** after `:: end`: “The museum has not read <paper, number>. The site of the <United Nations or UNESCO> is closed to its programs. <What is therefore missing here.>”
6. A figure of section 4 of the frames whose paper was not read stays out, with its clause. When the paper comes, the page's order is opened again, with two fresh readers (D-80).
7. `www.ohchr.org` has an open `robots.txt`, and still answered our program with 403 for one page on 26 December 2026. Ask such a host once; a refusal is not gone round.
8. Before any page is opened, its host's `robots.txt` is read, in a command of its own, and its answer looked at. A host that disallows our reader or refuses it is cited by link only.

### A new source

`source/wikipedia-en` is one row for all articles, and the slice has it: title and revision stand in the citation, with the address `/wiki/…`. An order that cites something else adds its own row:

1. A row in `schema/sources.json` with `id`, `kind`, `label`, `desc`, `lic`, `url`, `publisher` and `terms`, like the rows of D-01. The id is made of publisher and short title. The words of `terms` must
   read as the class in `lic` (“CC BY 4.0” for `cc-by`), and the licence is the one that the source's own page or file prints. A record of Zenodo has a row of its own, by its own page.
2. `node .engine/bin/museum.ts ingest base --on <today>` makes the record in `data/source/`, which `cite/verify.py` reads. The library of D-08 makes the records of books and articles that are in the harvest: look there first.
3. `node .engine/bin/museum.ts check schema`, then `private:check --on <today>`.

### Typefaces that are missing

The files of the museum are in `site/fonts/src/`: Andika, Charis SIL, Gentium Plus (Greek), Harmattan (Arabic), Noto Sans Coptic, Scheherazade New. A script without a file stands on its page in words and in
Latin letters. Two faces are asked of `ground-work`, each with its licence file (SIL Open Font License): Noto Sans Meroitic and Noto Sans Egyptian Hieroglyphs. No order waits for them.

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send eight-countries ground-work "Sudan, <id>: <what>" < request.md
```

The message names the exact file, set or item, why the museum needs it, and the order that waits. Nobody waits for the
answer: finish the order without the material, or take the next one. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the
   numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the
   work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. `npm run check`, then `node .engine/bin/museum.ts private:check --on <today>` once more; commit `ingest/reports/private-lists.json`.
   The report gives **one number** for all private lists together, and never an id or a name.

### A repair of a record

A record under `data/` is never changed by hand. A wrong direction, ring, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` or `contested` of `ingest/places.json` |
| `ingest/wikidata` | `keep`, `leave_out` or `contested` of `ingest/wikidata.json` |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

`prov.by` of the record names its importer. Then run the import as “Run an import” says, and commit the settings and the changed records together: these are the
only lines of `data/` that an order of group B changes. More than ten repairs of one kind are one fault of a setting: write it as one row for `museum` into
`docs/work-orders/QUESTIONS.md` instead.

### Files that several orders write

The engine's README gets a part with this name; it binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json` | D-01 to D-09, D-30a to D-31, D-50a to D-55, D-53, D-65, D-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again; the last two files are never merged by hand |
| `ingest/own-manifest.jsonl` | every order that opens a page outside the harvest | add your lines at the end, one for each file; change no other line. Two orders that opened the same page keep one line: the first that was merged |
| `schema/areas.json`, `schema/rings.json` | D-01, D-02, D-66 | one after the other |
| `schema/former.json` | D-01, D-80 | rows by hand only after the import of the same pull request; no row is ever taken out |
| `ingest/maps.json`, `schema/geo/` | D-02 (`units`, `pairs`, the outline), D-60 (every other key, the water; `derived/tiles/tiles.json`) | one after the other; D-60 changes nothing of D-02 |
| `schema/kinds.json` | D-07 | adds two kinds of a route |
| `ingest/reports/private-lists.json` | every order that changes `content/`, `data/`, `schema/`, `ingest/` or `site/` | never merged by hand: merge `main`, run `private:check --on <today>`, commit |
| `docs/work-orders/accounts-found.md` | D-09a writes it; D-30a to D-30d and D-50a to D-55 read it | a later order that finds an account adds its row at the end of the first table, and changes no other row |
| `ingest/frames.json` | D-30a to D-30d, D-50a to D-55, D-53 | add rows, change no other row; no row for a page that waits |
| `schema/own-voice.json` | D-04 first, then every order that needs an official name with a refused word | add rows, sorted by name, merged row by row (“Settled names that hold a refused word”) |
| `site/promises.json` | D-06 (`media`), D-60 (`atlas`, `search`), D-64, and the first order with a page of a new family: `route` D-07; `group` D-30a; `topic` D-31, D-50a or whichever is merged first | one line for each family, never twice; `about` is corrected when it is no longer true. After a build `node .engine/tools/deploy/smoke.mjs --files-only` passes |
| `schema/sources.json`, `data/source/`, `ingest/stamps.json`, `ingest/state.json` | D-01, and every order that cites something new (“A new source”) | add rows; after `main` is merged in, `museum ingest base` runs again and settles the last three |
| `schema/holders.json` | D-01, D-55, D-80 | add rows, change no other row |
| `ingest/selected/communities.json`, `data/group/` | D-30a, D-30b, D-30c, D-30d | one after the other, in this order |
| `ingest/places.json`, `ingest/wikidata.json`, `schema/record-fixes.json` | D-02, D-04, D-09, then any repair | add rows, change no other row |
| `schema/first-rank.json`, `schema/picture-links.json` | D-01, D-04, D-06 | one after the other |
| `schema/perspectives.json`, `content/reviews/pages.json` | D-30a to D-30d, D-50a to D-55, D-53 | add rows, change no other row |
| `site/templates/`, `site/styles/`, `site/strings/en.json` | D-60, D-63, D-64, D-66, D-70 | D-66 first; whoever merges second merges `main` before |
| `museum.json` | D-31 (`scripts`), D-71 (`floors`, which only rise) | each its own key |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command of the engine gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is
missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/place/old-dongola.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the
  citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names, not in the pull request. Its last column holds the answer, and
  an empty last cell is an open row. Such a table names records by id. It holds no name of a private list and no name that the hard block catches.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait.
- A picture that waits is not shown. It gets a look by a reader **who did not import it**, and by two readers where the
  rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader`, `date`, the answer (one of the
  rule's closed list, for example `no-people`, `people-alive-and-free`, `remains-before-1900`, `refuse`), `saw` (the hash
  of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition; **human remains of any time** (decision D10: burials
  of Kerma and the preserved bodies of the desert are told in words), so an answer that lets remains pass is never given here; a photograph of the dead, the wounded, the
  starving or the detained; people in chains; a burned village or a damaged museum as decoration; a photograph of the colonial time that shows people undressed, measured or held.
- A wall painting of Faras or Old Dongola needs two readers who find no prophet in it. In doubt it is withheld, and the record keeps its text.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step
`{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`. The shape is in the engine's
`contracts/selected.md`; the slice's own list is `ingest/selected/first.json`. Every row of `src` names a manifest line or a
place in a source that the museum has. **Each record says what binds it to this land:** a `tie` with its source in `x.s.tie`, or a year that gives its age, or an
area, or an edge to a place. A person, an object, a monument, an event, a work, a group, a topic or a route that has none of these gets no page, whatever
text is written for it, and no check says so (the engine's `site/lib/floor.ts`). A stop of a route and an edge to a person do not count. So every order looks that
`dist/<class>/<slug>/index.html` is there for each page that it writes. A page that was opened alone gets its line in `ingest/own-manifest.jsonl` and its
file in `MUSEUM_OWN_RAW`; its host's `robots.txt` is read first. `whc.unesco.org`, `dawn.com` and `bbc.co.uk` are closed to us
(`schema/closed-sites.json`). No identifier is typed: it is read from the file that stands beside it.

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by`, `written` and, after a correction, `revised`.
  Pattern: `content/en/place/old-dongola.md` and `content/en/monument/throne-hall-of-dongola.md`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision.
  `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is
  not written.
- **Which source comes first:** a study with an open licence that was read; then a scanned book or gazetteer, by its
  printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was
  read. Two of them where a date or a number differs, each named.
- A book of a colonial author gives facts, measures and dates. Its judgments of peoples are not repeated.
- This museum has no notes in a margin. A word that a child does not know is explained in the sentence where it stands.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no
  adjective of feeling. Short sentences. A child of ten can follow the first paragraph.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No year is taken from the working table of the concept.
- No quotation over 25 words from a work that is not free. No page is translated by machine and printed as a quotation.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by D-09. It has one row for each record of importance 1 and for the half of the
records of importance 2 with the most language editions of Wikipedia (`floors.cornerstone_accounts` 1 and
`floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, D-50a to D-55 |
| `group` of the kinds people, community and faith | D-30a to D-30d; D-53 for a people that these four do not name |
| `topic` of the kinds language and script | D-31 |
| `area`, `place`, `route` | the order of its direction, D-20 to D-24 |
| every other record | the order of its ring, D-10 to D-19d |

The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Ring | Direction | Importance | Order |
|---|---|---|---|---|---|---|
| `place/kerma` | Kerma | place | 3 | north | 1 | D-20 |

An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.

### A ring

Every order D-10 to D-19d makes these, for one ring. The page is type 3 of `docs/engineering/03-information-architecture.md`, section 2.3. Pattern: `content/en/period/christian-kingdoms.md`.

1. **The years.** Read the row of the ring in `schema/periods.json`, as D-01 wrote it. If the records of the first import contradict a limit, change the row with its source, and say so in the pull request.
2. **The text of the ring,** 600 to 900 words by `proof.py words`, at least 10 citations from at least 4 sources (the floors are 300 words and 5 citations). In this order: what changed at the
   beginning; how people lived; who ruled, and where; what was made and what remains; what is not known; what came next. It names at least one place in each direction that has records of the ring, clockwise
   from the north, and says in which directions the museum holds nothing yet. **For the rings 11 to 14 step 5 holds instead.**
3. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
4. **The names that must have a page.** Each has one. A state, a place, a monument, an event or a work without a record has a row in `docs/work-orders/QUESTIONS.md`; persons without one are one number in the pull request. Nobody adds one from memory.
5. **The rings 11 to 14,** whose subjects stand under frames, have a text of 300 to 600 words with at least 5 citations from at least 3 sources, in the neutral words of the frames: who ruled, from where, what changed on the
   land. What is contested gets one dated line and the link to its framed page. Two readers read it before it is public, as D-19a to D-19d say.
6. **The lead picture,** at most one: a picture that passed its look, of a place or an object, never under a frame, never remains. Without one the page is complete. The rings 11 to 14 have none.

This museum has no seals: the arc of a ring is drawn by `site/templates/coil.ts` for all rings alike.

### A direction

Every order D-20 to D-24 makes these, for one direction. The pages are types 4 and 6 of `docs/engineering/03-information-architecture.md`, sections 2.4 and 2.6.

1. **The text of the direction,** 500 to 800 words, at least 8 citations: its water and hills; its towns, beginning at its chief place; its languages; its rings in order; its crafts. No direction is measured
   by its distance from Khartoum.
2. **Names of places** in each language of the direction, each with its source.
3. **The peoples** who live there, from A to Z, each a link when its page is read, else its name.
4. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them. A town's account goes ring by ring.
5. **The page of each ring in the direction,** `/ring/<ring>/<direction>/`: data only. Each of the fourteen exists. Without records it says “The museum holds no record for this direction in this ring yet.”
   A record with a wrong ring or direction is repaired as “A repair of a record” says.
6. **The routes** that cross the direction: the sentence of each, when D-07 left it empty.

### A framed page

The orders D-30a to D-30d, D-50a to D-55 and D-53 make pages of the types 24 (quiet: a frame whose row has the kind A, B or C, alone or with another kind; the record carries the first letter of the row) and 25 (labelled
accounts: D to G) of `docs/engineering/03-information-architecture.md`. The pattern, for its form and not for its lengths, is
`content/en/event/baqt-and-church-of-old-dongola.md`, its frame in `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json` and its two lines in
`content/reviews/pages.json`.

1. **Write the frame** into `frames` of `schema/perspectives.json`: `frame`; `kind`; `order` only for the kinds A (`modern`,
   or `islamic` where Sunni sources stand first) and E (`ancient` or `islamic`); `labels`: only the accounts that the page has, because the check
   asks for each label of the frame, in the order of the row; `left_to_others`, `way_out`. Add each label that is new to `labels`; only labels of
   `docs/engineering/05-editorial-frames.md`, section 1.
2. **The agreed core:** 300 to 600 words of dated facts and counted figures, each figure with who counted it and when,
   and the range where counts differ. Its last paragraph says how the subject is remembered.
3. **The accounts,** each under `:: view <label>`, 100 to 200 words each. That no account is more than one and a half times as long as another is an aim and no gate: an account
   may be shorter when its sources say no more, and the page then says so. Nobody pads and nobody cuts for it; `proof.py views` warns. Each account has its own `{cite:…}`, from a source **of its holder**: a
   published statement of that state with its date, or the community's own account.
   **What counts as a community's own account:** a text whose author or publisher belongs to it, named and dated in the first sentence of the account; also when a scholar prints it, with that scholar
   named. A colonial officer, a traveller or a novelist from outside is never its voice. Each order says yes or no for its sources.
4. **An account that has no source** is never filled from another's words. Three kinds of account are **needed**: the academic view; the official position of the state whose act or claim the page tells; the own account of each
   people that suffered it. A finding of a court, a commission or a body of the UN is needed when it is the only source of the core. Every other label of the row is **wished**. The table “Each account has its document” of the order
   says it for each label.
   - **A needed account without a source** is the one stated gap that a page may have. It stands under its label with one sentence, which begins exactly “The museum has found no published text of” (“The museum has found no
     published text of the Azande on this war.”), and the readers answer `gap-stated`. The check `frames` asks for a source under each label, so the sentence cites the catalogue or the list in which the museum looked.
   - **Two needed accounts without a source,** or the missing own account on the page of a community itself (kind D): the page waits (“A page that waits”).
   - **A wished account without a source:** its label is not in the frame of this page, and the closing part, after `:: end`, says in one sentence whose account the museum has not read. It is no gap, and no page waits for it.
   - **At least two accounts with a source, always.** With fewer the page waits.
   - **In hand is only a text that can be opened today:** a file of the harvest, a file of `own/`, or an address that was opened. What has to come, is asked for or is known by its title is not in hand.
   - **An academic account never rests on a book in copyright alone.** Its first document is one that anyone can open; a book in copyright stands after it, when it can be read.
   - **Nobody writes a gap before the look.** The first step of each order looks for every missing needed account, and `docs/work-orders/proof/<id>-looked.md` says where.
   - **An official position has a dated document** that speaks for that state: a statement of its ministry or its head, a law, a treaty that it signed, a speech before its parliament. What a newspaper says of it is none.
   - **A finding of the United Nations or UNESCO whose paper was not read:** its label is left out, and the closing part names the paper (“The papers of the United Nations and UNESCO”).
5. **The words that people use:** each word that the row leaves to others, with who uses it and a source.
6. **A doubt that a cited source states** about the page's central fact is told in the core and attributed.
7. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its
   correction. The writer notes the last page that was read.
8. "The museum has read", never "the page has read". Wikipedia is cited at its `/wiki/` address with the revision.
9. **The way out:** one line to a calmer page, the one that the order names.
10. **Two fresh readers,** two agents with no part in the text: neither the writer nor the corrector. **The names are exact.** The head of the text has `by: Claude Opus 5.6` for its writer. The lines in
    `content/reviews/pages.json` have `reader` “Claude Opus 5.6, reader A” and in `second` the `reader` “Claude Sonnet 5.6, reader B”: a model, a comma and a role. The role is never “writer” or “reviser”. The two read the text that
    `node .engine/tools/check/second-reader.ts <id>` prints, and open its sources. They answer the five questions of the
    engine's `docs/engineering/08-editorial-method.md`, section 9. When `nothing-serious` and `gap-stated` are both true, the answer is `gap-stated`. When both readers give the same answers, the line goes into
    `content/reviews/pages.json`. A change of one word makes the line stale: read again.
11. **The build makes the page only when the line stands** and holds for the present words. Before that `dist/` has no page, and that is right. After the line: `npm run build`, then `node .engine/bin/museum.ts addresses:lock`, and commit `site/addresses.lock`.
    **The frame on the record.** A record by hand carries `x.frame` itself. No importer writes it: a record that an importer made (a person, a state, a place) gets the row `"<id>": "<frame>"` in
    `ingest/frames.json`, and the import puts `x.frame` on it. It stops at an id that no record has, and at a frame that `schema/perspectives.json` does not know. Within the order, until the two readers' lines
    stand, the record has the flag `below-floor`, so no page and no link; after them run the import once more. **What is merged is a page with both lines, or a page that waits;** the next passage says what that one may leave behind. **The flag `contested` stays for good:** no order removes a flag of `schema/flags.lock.json`.
12. A page of the kinds A, B or C, and of the frames `mahdi-and-mahdist-state` and `laws-of-1983`, is quiet: the text card, no arc, no colour, no movement, no picture as decoration. A page of
    the kinds D to G has the same blocks in the museum's usual frame.

13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these. The reader answers all five for each page, one row each in
    `docs/work-orders/proof/<id>-five.md`; the order gives an example of its own.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others, never only the part that suits the page.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Two names against two is a claim about weight.
    - **Test 5:** a scholar or a speaker who is known only through another book is given as such.
14. **From the readers of other framed pages:**
    - What a historian reports of a chronicle stands under the academic label. The account of a community stands only on that community's own published words.
    - One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core.
    - The person who gave an order, the deed itself, and those who survived are named when a source names them.
    - A day that only a statement of Wikidata without a reference gives is no fact.
    - A card needs a source that shows the disagreement.
15. **On slavery** (from the readers of the slice's page): people held as slaves are told as people, by name where a source names them. A page that says “no source
    names them” has looked in every source that it cites.
16. **A page of the kind D** begins with a short “What the sources agree on”: plain, dated facts that nobody disputes, with their sources. The community's own account is the first of the accounts after it, and the academic account stands beside it.
17. The slice's page shows the form. It has a core of 176 words and accounts of 676, 629 and 357, because its readers asked for each scholar to the end. It is no measure of
    length: `proof.py views` is, and it refuses the slice's page. When a page cannot be right within 200 words for an account, let the row stand outside and say why in the pull request.

### A page that waits

A page waits when “A framed page”, step 4, says so, after the look of the order's first step. **It leaves nothing half done:**

- its record keeps the flags `below-floor` and `contested`, so it has no page and no link;
- **not committed** are: its row in `frames` of `schema/perspectives.json`, its text and its `.cites.json`, `x.frame` and `x.tensions` on the record, its row in `ingest/frames.json`, and its card. So the check `frames` stays green;
- one row in `docs/work-orders/QUESTIONS.md` names the page by its id with the class (`event/the-protests-of-1964-and-1985`) and each source that is wanted. `proof.py` reads this row: the commands `words`, `cited`, `views`, `parts` and
  `table` pass over a text that is not there when its id stands in `QUESTIONS.md`, and fail without the row;
- the other pages of the order are merged without it. When the source comes, the order is opened again for this page alone (D-80).

### Settled names that hold a refused word

The engine's `schema/own-voice.json` refuses some words in the museum's own voice: liberation, revolution, conquest, occupation, uprising, coup, massacre, invasion, regime and others.

- **An official name** of a state, a party, an army, a treaty, a holiday or an institution that holds such a word goes into the museum's own `schema/own-voice.json`: `{"names": [{"name": "<letter for letter>", "why": "<whose official
  name it is>"}]}`. A name has two words or more and a capital letter. D-04 writes the file first, with the names of its table. Any later order adds a row, sorted by name.
- **The label of an event that merely needs the word** gets plain words in `labels` of `schema/record-fixes.json`: who did what, where, when (“The army removes Omar al-Bashir, April 2019”). D-04 has the table.
- **A name that a side gives to an event** is no settled name. It stands inside that side's labelled account.
- When a settled name on a page holds a word, this word is not repeated in `left_to_others` of that page's frame. In this museum the case is “liberation”: the frame `mahdi-and-mahdist-state` alone has it in its list, and
  no page of that frame names the movement or the army of the south.
- `node .engine/tools/check/own-voice.ts` writes `reports/own-voice-labels.md`, the labels that still wait. `check:launch` fails until it says “None.”

### What the accounts are asked from the ground work

The tables “Each account has its document” of D-30a to D-30d and D-50a to D-55 point to this list by its number. These documents are known by author and title alone, from general knowledge: the title page holds, and a document that says
nothing on the subject counts as none. One message for one order, with its points (“Ask the ground work”).

| Point | Document |
|---|---|
| 1 | Francis Mading Deng, “Africans of Two Worlds: The Dinka in Afro-Arab Sudan”, Yale University Press, 1978: Dinka chiefs, by name, on their past |
| 2 | Suleiman Musa Rahhal (editor), “The Right to Be Nuba”, Red Sea Press, 2001: Nuba writers |
| 3 | Janet J. Ewald, “Soldiers, Traders, and Slaves”, University of Wisconsin Press, 1990 |
| 4 | Richard Hill, “Egypt in the Sudan, 1820–1881”, Oxford University Press, 1959 |
| 5 | P. M. Holt, “The Mahdist State in the Sudan, 1881–1898”, second edition, Clarendon Press, 1970 |
| 6 | Muḥammad Ibrāhīm Abū Salīm (editor), “al-Āthār al-kāmila lil-Imām al-Mahdī”, seven volumes, Khartoum University Press, 1990 to 1994: the Mahdi's own letters and proclamations |
| 7 | al-Ṣādiq al-Mahdī, “Yasʾalūnaka ʿan al-Mahdiyya”, Beirut, 1975 |
| 8 | ʿAbd al-Raḥmān al-Mahdī, “Jihād fī sabīl al-istiqlāl”, edited by al-Ṣādiq al-Mahdī, Khartoum |
| 9 | Hassan Dafalla, “The Nubian Exodus”, C. Hurst, 1975 |
| 10 | Douglas H. Johnson, “The Root Causes of Sudan's Civil Wars”, James Currey, 2003 |
| 11 | Wal Duany, “Neither Palaces nor Prisons: The Constitution of Order among the Nuer”, doctoral thesis, Indiana University, 1992: a Nuer writer |
| 12 | Walter Kunijwok Gwado Ayoker, “Government and Community in a Modern State: A Case Study of the Shilluk and their Neighbours”, doctoral thesis, Oxford, 1982: a Shilluk writer |
| 13 | David Keen, “The Benefits of Famine”, Princeton University Press, 1994 |
| 14 | Luka Biong Deng, “Famine in the Sudan: Causes, Preparedness and Response”, IDS Discussion Paper 369, Institute of Development Studies, 1999: a Dinka writer, on the famine of 1998 |
| 15 | Jok Madut Jok, “War and Slavery in Sudan”, University of Pennsylvania Press, 2001: a Dinka writer |
| 16 | W. J. Berridge, “Civil Uprisings in Modern Sudan”, Bloomsbury, 2015 |
| 17 | The Transitional Constitution of the Republic of the Sudan, October 1985: its preamble |
| 18 | The judgment of the Supreme Court of Sudan of 18 November 1986 in the suit of Asma Mahmud Muhammad Taha and another against the government of Sudan, in the court's own words |
| 19 | The judgment of the high Sharia court in Khartoum of November 1968 on Mahmud Muhammad Taha |
| 20 | Faisal Abdel Rahman Ali Taha, “Some Legal Aspects of the Anglo-Egyptian Condominium over the Sudan: 1899–1954”, British Yearbook of International Law 76, 2005 |
| 21 | The letters of Sudan to the Security Council on the Hala'ib Triangle: S/2016/252 of March 2016 and S/2017/791 of September 2017 |
| 22 | A paper of Sudan's own on al-Fashaga: a statement of its ministry of foreign affairs of December 2020 to March 2021, with its day |
| 23 | The final award of the Permanent Court of Arbitration of 22 July 2009, The Government of Sudan and the Sudan People's Liberation Movement/Army (Abyei Arbitration), with the dissent |
| 24 | Harry Verhoeven, “Water, Civilisation and Power in Sudan”, Cambridge University Press, 2015 |
| 25 | Daoud Hari, “The Translator: A Tribesman's Memoir of Darfur”, Random House, 2008: a Zaghawa writer |
| 26 | The press release of the Representatives of the Massaleit Community in Exile of 5 December 2003, from the community's own page |
| 27 | Sharif Harir, “'Arab Belt' versus 'African Belt'”, in Harir and Tvedt (editors), “Short-Cut to Decay: The Case of the Sudan”, Nordiska Afrikainstitutet, Uppsala, 1994: a Zaghawa writer |
| 28 | William Y. Adams, “Nubia: Corridor to Africa”, Allen Lane, 1977 |
| 29 | William C. Young, “The Rashaayda Bedouin”, Harcourt Brace, 1996 |
| 30 | Ahmed Al-Shahi, “Themes from Northern Sudan”, Ithaca Press, 1986 |
| 31 | The dīwān of Ḥājj al-Māḥī, poet of the Shaigiya land in the nineteenth century, in a printed edition of Khartoum |
| 32 | R. S. O'Fahey, “The Darfur Sultanate: A History”, Hurst, 2008 |
| 33 | Lidwien Kapteijns, “Mahdist Faith and Sudanic Tradition”, KPI, 1985 |
| 34 | Talal Asad, “The Kababish Arabs”, C. Hurst, 1970 |
| 35 | Francis Mading Deng, “The Dinka and Their Songs”, Clarendon Press, 1973 |
| 36 | Godfrey Lienhardt, “Divinity and Experience: The Religion of the Dinka”, Clarendon Press, 1961 |
| 37 | E. E. Evans-Pritchard, “The Divine Kingship of the Shilluk of the Nilotic Sudan”, Cambridge University Press, 1948 |
| 38 | E. E. Evans-Pritchard, “The Zande Trickster”, Clarendon Press, 1967: tales told by Azande, with the tellers |
| 39 | E. E. Evans-Pritchard, “The Azande: History and Political Institutions”, Clarendon Press, 1971 |
| 40 | ʿUmar al-Naqar, “The Pilgrimage Tradition in West Africa”, Khartoum University Press, 1972 |
| 41 | Werner, Anderson and Wheeler, “Day of Devastation, Day of Contentment: The History of the Sudanese Church across 2000 Years”, Paulines, 2000 |
| 42 | Antonis Chaldeos, “The Greek Community in Sudan (19th–21st cen.)”, Athens, 2017 |
| 43 | Eli S. Malka, “Jacob's Children in the Land of the Mahdi: Jews of the Sudan”, Syracuse University Press, 1997: a member of the community |
| 44 | Gabriel R. Warburg, “Notes on the Jewish Community in Sudan”, Bulletin of the Israeli Academic Center in Cairo |
| 45 | Gabriel R. Warburg, “Islam, Sectarianism and Politics in Sudan since the Mahdiyya”, Hurst, 2003 |
| 46 | Muḥammad ʿUthmān al-Mīrghanī, the book of the Prophet's birth that the Khatmiyya read (“al-Asrār al-rabbāniyya”), in a free edition |
| 47 | Yusuf Fadl Hasan, “The Arabs and the Sudan”, Edinburgh University Press, 1967 |
| 48 | Jay Spaulding, “The Heroic Age in Sinnār”, Michigan State University, 1985 |
| 49 | Neil McHugh, “Holymen of the Blue Nile”, Northwestern University Press, 1994 |
| 50 | László Török, “The Kingdom of Kush: Handbook of the Napatan-Meroitic Civilization”, Brill, 1997 |
| 51 | Frédéric Payraudeau, “Retour sur la succession Shabaqo-Shabataqo”, Nehet 1, 2014 |
| 52 | Yvonne J. Markowitz and Peter Lacovara, “The Ferlini Treasure in Archeological Perspective”, Journal of the American Research Center in Egypt 33, 1996 |
| 53 | Timothy Kendall, “Kerma and the Kingdom of Kush, 2500–1500 B.C.”, Smithsonian Institution, 1997 |
| 54 | Alexandra Fletcher, Daniel Antoine and J. D. Hill (editors), “Regarding the Dead: Human Remains in the British Museum”, British Museum, 2014 |

**The framed pages today,** counted from the tables of the orders by `python3 -I docs/work-orders/proof.py sources`, without D-53 (26 December 2026): **54 pages; 1 has every needed account in hand; 5 have one gap; 48 would wait.**
Of 199 accounts 55 are in hand. “In hand” is only what can be opened. The number is a warning and no decision: D-09a looks for each needed account, and then the first step of each order.

### Where an open source is looked for

D-09a goes this way for every framed page, and each framed order after it for what is still missing. The places, in this order:

1. The harvest and `own/`: `grep -il <word> "$MUSEUM_RAW"/manifests/*.jsonl`, `ls "$MUSEUM_OWN_RAW"`.
2. **Open studies:** DOAJ, OAPEN, DOAB, OpenEdition (`journals.openedition.org`, `books.openedition.org`), the repositories and theses of universities, and the open issues of a journal. Search the subject in English, French, German and Arabic.
3. The community's own associations, churches, mosques, foundations, archives and newspapers, in its own language too.
4. Ministries, the state's news agency, the official journals and the debates of parliaments.
5. Wikisource and the Internet Archive, for texts out of copyright alone.

The rules, for each of them:

- **`robots.txt` first,** in a command of its own; look at the answer; the page comes in a later command, and with a pause between two pages. When a host is closed, its address is a link, and nothing is taken from it.
- No login, no form, no way around a bot check or a pay wall, no mirror of a book in copyright. The hosts of `schema/closed-sites.json` stay closed, and so do those of the United Nations and UNESCO.
- **What was found on 26 December 2026.** Open: `archive.org`, `journals.openedition.org`, `www.cambridge.org`, `www.njas.fi`, `www.peaceagreements.org`, `www.constituteproject.org`, `www.internationalwaterlaw.org`, `www.icc-cpi.int`, `africanlii.org`, `reliefweb.int`,
  `api.parliament.uk`, `alfikra.org` (not its folders for files and pictures), `dabangasudan.org` (not its search) and `talesofjewishsudan.com`; `diva-portal.org` asks for ten seconds between two pages. They refused us: `suna-sd.net`, `sudantribune.com`, `www.sudanarchive.net`,
  `docs.pca-cpa.org`, `hansard.parliament.uk`, `www.mfa.gov.eg`, `www.egyptindependent.com`; `fmreview.org` gave no answer. The writers of Syria's orders found Persée, HAL and eScholarship closed on the same day. Read each file again: it can change.
- **A page that is read is saved** to `MUSEUM_OWN_RAW`, with its line in `ingest/own-manifest.jsonl`, only when it is out of copyright or its licence is CC0, CC BY or CC BY-SA. Everything else, NC and ND among it, is read and cited: the address, the
  day and the place in the text are noted, and no copy is kept.
- A summary by a search engine or by another program is no reading. Whoever writes a row has opened the text and stands at the place.
- A source whose title or address the hard block catches is not cited, and it is not written down anywhere.

### The readings of a tension card

The check of a card wants each reading under a label of the closed list, and asks for no order. **The order is that of the framed page on which the card stands:** its labels come in the same order, whatever order section 5 of the frames has. What section 5 of the frames calls “the inscriptions of Kush”, “the Egyptian records”, “the Arabic
writers”, “the genealogies as the peoples tell them” or “Holders' statements” is no label: it stands in `agreed`, attributed and dated, or under the label of the community that tells it. A count stands
under the label of who counted. Two scholars who disagree stand in two readings, both under `Academic debate`, each named. **A card is printed only on a framed page:** its slug stands in `x.tensions` of that record.

**The shape.** `agreed` and `open` are plain texts. Each reading is `{ "label", "says", "sources": ["source/…"] }`. The checks `frames` and `second-reader` read a card. The whole card of the slice, `content/tensions/what-the-baqt-was.json`:

```json
{
 "by": "Claude Opus 5.6 and Claude Sonnet 5.6",
 "written": "2026-12-26",
 "question": "What was the baqt: a treaty, a truce or a tribute?",
 "agreed": "After the siege of Dongola in 652 the governor of Egypt and the Nubians made peace. People held as slaves were sent north, and food and cloth came south. Writers in Arabic called this the baqt, a word that comes from Greek.",
 "open": "Whether a yearly number of slaves was a duty from the beginning, whether the two sides understood the agreement in the same way, and with which king it was first made. The museum has read two Arabic writers in translation and one study at length; it knows Jay Spaulding, Heinz Halm and Bar Hebraeus only through that study.",
 "readings": [
  {
   "label": "As Sunni tradition tells it",
   "says": "The Arabic writers differ among themselves. Al-Baladhuri, in the ninth century, has several reports: 300 slaves a year as a present, with food as a present in return; or 400 a year for food. He also writes that the caliph al-Mahdi held Nubia to 360 a year and a giraffe; where he tells what the Nubians later said of this, the payment is a tribute (in Arabic, bakt). He quotes an earlier scholar who said that it was no treaty but a truce. Al-Maqrizi, more than five centuries later, gives a written document with a yearly duty of 360 slaves, and the translation of 1819 calls it a tribute.",
   "sources": [
    "source/baladhuri-hitti-1916",
    "source/burckhardt-nubia-1819"
   ]
  },
  {
   "label": "Academic debate",
   "says": "On the evidence from Nubia, Geoffrey Khan writes that Arabic letters of the eleventh and twelfth centuries, found at Qasr Ibrim, never speak of a fixed number of slaves. In them a Nubian officer and an Egyptian officer deal as equals: the one requires the merchants to come in peace, the other requires that they be protected. He adds that deliveries of a fixed number at the same time cannot be ruled out, though the letters hold no trace of them. Coptic letters of the eighth century from the same place speak of the return of runaway slaves and not of a yearly number. He also cites Bar Hebraeus, who has a Nubian king say that his side stopped its deliveries because the other side had stopped its own.",
   "sources": [
    "source/khan-arabic-documents-2024"
   ]
  },
  {
   "label": "Academic debate",
   "says": "Khan calls the first agreement a truce, ratified by gifts from both sides, and writes that it was made with the kingdom of Nobadia; Heinz Halm argues too that it was made with Nobadia and not with the king at Dongola. Jay Spaulding argues that by the ninth century Muslims had come to see it as a lasting duty. Stanley Lane-Poole, in 1901, told it as a tribute that the Nubians paid until the time of the Mamluks.",
   "sources": [
    "source/khan-arabic-documents-2024",
    "source/lane-poole-egypt-1901"
   ]
  }
 ]
}
```

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the hard block the number of
  the entry, never the name;
- the licence of a source is unclear: "CC BY-IGO" without a version, "public domain" without a reason, or an uploader's mark
  on a book that is not old.

### The proof of a content order

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>`, before `npm run check` | writes the new mark; commit `ingest/reports/private-lists.json`. Every change in `content/`, `data/`, `schema/`, `ingest/` or `site/` makes the old mark stale. Run it again after `main` is merged in |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order |
| `node .engine/bin/museum.ts check safety` | no hit |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

The pull request in `amado2k5/sudan-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day;
the numbers of "Done when", each copied from a command; what the second reader found and what was repaired; which states, places, monuments,
events and works are not in the import, and how many persons, as one number; the request that was sent to `ground-work`. In the same pull request, the order's line in
`docs/work-orders/STATE.md`: state, pull request, and the numbers in one line.
