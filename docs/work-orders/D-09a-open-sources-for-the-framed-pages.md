# D-09a · Open sources for the framed pages

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-01 |
| May run beside | every other order of group A: it reads the harvest and the web, and changes no record. It shares `ingest/own-manifest.jsonl` (“Files that several orders write”) |
| Model | Opus |
| Size | 53 pages with 107 needed accounts that are not in hand; at most 20 minutes a page, so 18 hours at the most. Counted from the tables of the orders by `proof.py sources` |
| Second reader | yes: a fresh Sonnet opens every fifth row |

## Goal

Every page under a frame gets its accounts from texts that anyone can open. Whoever writes such a page finds a list that says which text speaks for whom, where it stands, and what it says; and what nobody could find is known before the writing begins.

## Read

- “Where an open source is looked for”, “A framed page” (steps 1, 3, 4 and 14), “A text and its citations”, “The papers of the United Nations and UNESCO” and “Work folders” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1, 2, 3 and 4.
- The table “Each account has its document” in D-50a, D-50b, D-50c, D-51, D-52, D-54a, D-54b, D-55, D-30a, D-30b, D-30c, D-30d. Nothing else of these orders is needed.

## Inputs

- The harvest, by its manifests when they are there, and `MUSEUM_OWN_RAW` with `ingest/own-manifest.jsonl` of D-01. The order does not wait for the harvest of Sudan.
- **The count today:** 54 pages; 1 has every needed account in hand, 5 have one gap, 48 would wait. `python3 -I docs/work-orders/proof.py sources` prints it page by page.
- **Files that this order writes:** `docs/work-orders/accounts-found.md` and `docs/work-orders/proof/D-09a-reader.md`, both new; files in `MUSEUM_OWN_RAW`; lines in `ingest/own-manifest.jsonl`; rows in `schema/closed-sites.json` for a host that refuses us; one row in `docs/work-orders/QUESTIONS.md`; `ingest/reports/private-lists.json`.
- **Not to be touched:** `data/`, `content/`, `schema/perspectives.json`, the harvest, and the orders themselves. No page is written here.
- **Example of a row of the first table,** which D-51 has already and which is not copied:

  ```
  | `place/al-fashaga` | `Official position of Ethiopia` | needed | Ministry of Foreign Affairs of Ethiopia, press statement on the border with Sudan (2021) | https://ethiopianembassy.org/press-statement-on-ethiopia-sudan-border-february-18-2021/ | no licence printed: read and cited, no copy | yes: the ministry speaks, on the page of its embassy | the whole statement: it gives the view of Ethiopia's ministry on the border with Sudan | 2026-12-26 |
  ```


## Steps

1. Branch `wo/D-09a-open-sources` from `main`. Run `python3 -I docs/work-orders/proof.py sources` and keep its last three lines: they are “before”.
2. Write `docs/work-orders/accounts-found.md` with its title, one sentence on what it is, and two tables under the headings `## Found` and `## Searched for and not found`. The heads, letter by letter, because `proof.py` and the framed orders read them:

   ```
   | Page | Label | Needed or wished | Document | Address | Licence | Whose account, and why | What it says on the subject | Day |
   |---|---|---|---|---|---|---|---|---|

   | Page | Label | Needed or wished | Where it was looked for | Day |
   |---|---|---|---|---|
   ```

   - **Page:** the id with its class, between backticks. **Label:** one label between backticks, letter by letter as in the order's table; two labels are two rows. Where the order prints `Academic consensus` or `Academic debate`, write the one that the text can carry.
   - **Document:** author, title, year; for an article also its journal and number; for a text that another prints, both.
   - **Address:** the page that was opened, or `local_path` for a file of the harvest or of `own/`.
   - **Licence:** as the page itself prints it. Without a word on it: “no licence printed: read and cited, no copy”.
   - **Whose account, and why:** for an own account “yes” and the page that proves that author or publisher belongs to the community (“A framed page”, step 3); for a state the office that speaks; for a scholar the place where they teach or published.
   - **What it says on the subject:** the page or paragraph, then one plain sentence in your own words, 40 words at the most. No quotation, and none of the words that section 2 of the frames leaves to those who use them.
   - **Day:** the day on which you opened it, as `2026-12-26`.
   - No cell holds an upright line, the sign that parts the cells.
3. **Search, page by page,** in this order of the table and for the accounts of its third column. A clock stands beside you: 20 minutes a page, and then the next one, also when nothing was found. The way and its rules are “Where an open source is looked for” of the README; the last column says where to look besides. An article that is named here was found by its title and not opened.

   | Page | Order | Needed, and not in hand | Look also at |
   |---|---|---|---|
   | `topic/the-slave-trade-of-the-nineteenth-century` | D-50a | `Academic consensus` or `Academic debate`, `Dinka's own account`, `Nuba's own account`, `Shilluk's own account` | open journals of African and of slavery studies; for the peoples Dinka, Nuba and Shilluk writers and speakers by name in theses and open books, and Westermann 1912 |
   | `state/turkish-and-egyptian-rule` | D-50a | `Academic consensus` or `Academic debate`, `Dinka's own account`, `Nuba's own account`, `Shilluk's own account` | open journals on Egypt and the Nile in the nineteenth century; for the peoples Dinka, Nuba and Shilluk writers and speakers by name in theses and open books, and Westermann 1912 |
   | `person/muhammad-ahmad` | D-50a | `Academic consensus` or `Academic debate`, `Ansar's own account` | the Mahdi's letters and al-Kurdufani in Arabic on the Internet Archive, when out of copyright; pages of the Ansar's own body; the article of al-Mutayri 2023 |
   | `state/mahdist-state` | D-50a | `Academic consensus` or `Academic debate`, `Ansar's own account` | as for Muhammad Ahmad; Layish 2000 on OpenEdition, on the law of the Mahdi |
   | `state/anglo-egyptian-sudan` | D-50b | `Academic consensus` or `Academic debate` | the article of Khalaf and Abid 2022; theses on the condominium |
   | `topic/the-separate-rule-of-the-south` | D-50b | `Academic consensus` or `Academic debate` | the article of Dani 2016; theses on the closed districts and on the Juba conference of 1947 |
   | `event/the-drowning-of-wadi-halfa-and-nubia-in-1964` | D-50b | `Academic consensus` or `Academic debate`, `Nubian's own account` | Nubian societies in Sudan and abroad and their magazines; theses on New Halfa |
   | `event/the-first-war-in-the-south` | D-50c | `Academic consensus` or `Academic debate`, `Azande's own account`, `Dinka's own account`, `Nuer's own account`, `Shilluk's own account` | the article of Özdağ 2024; for the peoples theses by writers of the south, church archives and the open books of the Rift Valley Institute, for speakers by name |
   | `event/the-second-war-in-the-south` | D-50c | `Academic consensus` or `Academic debate`, `Nuba's own account`, `Shilluk's own account` | open journals of African studies; for the Nuba and the Shilluk theses by writers of the south, church archives and the open books of the Rift Valley Institute, for speakers by name |
   | `event/the-famines-of-1988-and-1998` | D-50c | `Academic consensus` or `Academic debate`, `Official position of Sudan`, `Dinka's own account` | the review of Operation Lifeline Sudan of 1996; the repository of the Institute of Development Studies; the words of the government in its newspapers and before the UN |
   | `topic/the-abductions-of-the-1980s-and-1990s` | D-50c | `Official position of Sudan`, `Dinka's own account` | the reports of the government's own committee; Dinka writers and chiefs by name in open studies of the Rift Valley Institute |
   | `event/the-protests-of-1964-and-1985` | D-50c | `Academic consensus` or `Academic debate`, `Official position of Sudan` | theses on October 1964 and April 1985; collections of constitutions; the papers of the transitional governments |
   | `event/the-protests-of-2018-and-2019` | D-50c | `Academic consensus` or `Academic debate` | the articles of Nur 2023 and of Ali and others 2022 |
   | `event/the-takeover-of-october-2021` | D-50c | `Academic consensus` or `Academic debate`, `Official position of Sudan` | the article of Ali and others 2022; the statement of 25 October 2021 by the head of the army, on a page of the state |
   | `event/the-laws-of-1983-and-the-trial-of-mahmud-muhammad-taha` | D-50c | `Academic consensus` or `Academic debate`, `Finding of the Supreme Court of Sudan` | the article of Rak 2023; collections of the judgments of Sudan's courts, and `africanlii.org` |
   | `person/mahmud-muhammad-taha` | D-50c | `Academic consensus` or `Academic debate`, `Finding of the Supreme Court of Sudan` | as for the trial |
   | `event/the-separation-of-south-sudan-in-2011` | D-51 | `Academic consensus` or `Academic debate` | the article of Kumsa 2017; open journals on the vote of January 2011 |
   | `place/abyei` | D-51 | `Finding of the Permanent Court of Arbitration` | the award of 22 July 2009 on another open page than the closed host of the court; open collections of awards between states |
   | `place/halaib-triangle` | D-51 | `Academic consensus` or `Academic debate`, `Official position of Sudan` | theses and open journals on the border of 1899 and 1902; statements of Sudan's ministry on its own site and those of its embassies |
   | `place/al-fashaga` | D-51 | `Academic consensus` or `Academic debate`, `Official position of Sudan` | the articles of Sulieman 2025 and of Fayadh and Abid 2023; statements of Sudan's ministry of December 2020 to March 2021 on the sites of its embassies |
   | `event/the-war-in-sudan-since-15-april-2023` | D-52 | `Academic debate`, `Fur's own account`, `Zaghawa's own account` | the articles of Ahmed and others 2025 and of Etefa 2026; for the Fur and the Zaghawa associations and councils of each people abroad, each with the question whether it took part in the fighting |
   | `event/the-war-in-darfur-since-2003` | D-52 | `Academic consensus` or `Academic debate`, `Fur's own account`, `Masalit's own account`, `Zaghawa's own account` | the articles of Tar 2006 and of O'Fahey 2016; for the three peoples associations abroad and memoirs by named writers, each with the question whether they took part in the fighting |
   | `event/the-government-of-omar-al-bashir` | D-52 | `Academic consensus` or `Academic debate` | open journals and theses on the years 1989 to 2019; none whose title names an organisation of the hard block |
   | `event/kings-of-kush-who-ruled-egypt` | D-54a | `Academic consensus`, `Academic debate` | the articles of Cox 2024 and of Bellis and others 2019; the open journal “Sudan & Nubia”; at least three scholars for the consensus |
   | `event/the-coming-of-christianity-to-nubia` | D-54a | `Academic consensus` or `Academic debate`, `As Nubian Christian tradition tells it` | the articles of Martens-Czarnecka 2015 and Kobishchanov 2022; Griffith, “The Nubian Texts of the Christian Period”, 1913, out of copyright |
   | `event/the-coming-of-islam-to-nubia` | D-54b | `Academic consensus` or `Academic debate` | open journals on Arabic sources for Nubia and on Dongola; theses |
   | `event/the-conversion-of-the-first-funj-king` | D-54b | `Academic debate`, `As Funj tradition tells it` | MacMichael 1922, volume 2, for the Funj Chronicle, after a look at its copyright; open journals on Sennar |
   | `topic/the-saints-of-the-nile` | D-54b | `Academic consensus` or `Academic debate`, `As Sufi tradition tells it` | the article of Bozbaş 2025; MacMichael 1922, volume 2, for the Ṭabaqāt, after a look at its copyright |
   | `topic/the-gold-of-queen-amanishakheto` | D-55 | `Academic consensus` or `Academic debate` | open studies of the finds of Ferlini; the open publications of the two holders |
   | `topic/the-finds-of-kerma` | D-55 | `Academic consensus` or `Academic debate` | Reisner, “Excavations at Kerma”, 1923, after a look at its copyright; open studies of the Swiss mission |
   | `topic/the-wall-paintings-of-faras` | D-55 | `Academic consensus` or `Academic debate` | the article of Łaptaś 2024; the open journal “Polish Archaeology in the Mediterranean” |
   | `topic/human-remains-in-this-museum` | D-55 | `Academic consensus` or `Academic debate` | open studies on human remains from the Nile valley in museums; “Sudan & Nubia” |
   | `group/beja` | D-30a | `Beja's own account`, `Academic consensus` or `Academic debate` | the article of Mohamed-Tahir Hamid Ahmed 2024: whether the writer says that they are Beja; Dahl and Hjort-af-Ornas 2006 |
   | `group/nubians` | D-30a | `Nubian's own account`, `Academic consensus` or `Academic debate` | Mutwakkil Amīn in Arabic; Nubian societies and their magazines; open journals of Nubian studies |
   | `group/rashaida` | D-30a | `Rashaida's own account`, `Academic consensus` or `Academic debate` | poems and family histories by Rashaida; theses on Kassala and the coast |
   | `group/jaalin` | D-30a | `Ja'alin's own account`, `Academic consensus` or `Academic debate` | MacMichael 1922, volume 2, after a look at its copyright; the article of Abdullahi Ali Ibrahim 1988 |
   | `group/shaigiya` | D-30a | `Shaigiya's own account`, `Academic consensus` or `Academic debate` | the poems of Ḥājj al-Māḥī, out of copyright in Arabic; theses on the Shaigiya land |
   | `group/fur` | D-30b | `Fur's own account`, `Academic consensus` or `Academic debate` | Fur associations abroad and Fur writers in theses; open studies of the sultanate |
   | `group/masalit` | D-30b | `Masalit's own account`, `Academic consensus` or `Academic debate` | the sultanate's own office and Masalit associations abroad; theses |
   | `group/zaghawa` | D-30b | `Zaghawa's own account`, `Academic consensus` or `Academic debate` | Sharif Harir in open books of the Nordic Africa Institute; the article of Chevrillon-Guibert 2017 |
   | `group/nuba` | D-30b | `Nuba's own account`, `Academic consensus` or `Academic debate` | Nuba writers in Forced Migration Review 53; Nuba associations abroad; the article of Abdalla 2025 |
   | `group/kababish` | D-30b | `Kababish's own account`, `Academic consensus` or `Academic debate` | poems of the Kababish in open studies, with the poet named; theses on Kordofan |
   | `group/baggara` | D-30b | `Baggara's own account`, `Academic consensus` or `Academic debate` | songs and stories with the singer named in open studies of their Arabic; Manfredi and Roset 2021 |
   | `group/dinka` | D-30c | `Dinka's own account`, `Academic consensus` or `Academic debate` | Dinka writers in theses; the open books of the Rift Valley Institute; church archives |
   | `group/nuer` | D-30c | `Nuer's own account`, `Academic consensus` or `Academic debate` | the thesis of Wal Duany; the article of Johnson 1979 |
   | `group/shilluk` | D-30c | `Shilluk's own account`, `Academic consensus` or `Academic debate` | Westermann 1912, with the tellers named; Shilluk writers in theses |
   | `group/azande` | D-30c | `Azande's own account`, `Academic consensus` or `Academic debate` | texts by Azande that the Internet Archive has out of copyright; the open tales with named tellers; theses |
   | `group/fellata` | D-30c | `Fellata's own account`, `Academic consensus` or `Academic debate` | associations of Hausa and Fulani people in Sudan; theses on the pilgrims from the west |
   | `group/copts-in-sudan` | D-30d | `Copt's own account`, `Academic consensus` or `Academic debate` | the Coptic dioceses of Khartoum and Omdurman, and their magazines; theses on the Copts of Sudan |
   | `group/greeks-in-sudan` | D-30d | `Greek's own account`, `Academic consensus` or `Academic debate` | the Greek community of Khartoum and the Greek diocese; theses on the Greeks of Sudan |
   | `group/jews-in-sudan` | D-30d | `Jewish's own account`, `Academic consensus` or `Academic debate` | `talesofjewishsudan.com`, whose `robots.txt` was open on 26 December 2026; open journals of Jewish studies |
   | `group/ansar` | D-30d | `Ansar's own account`, `Academic consensus` or `Academic debate` | the Ansar's own body and its printed prayers; open journals on the Mahdi's followers after 1898 |
   | `group/khatmiyya` | D-30d | `Khatmiyya's own account`, `Academic consensus` or `Academic debate` | the order's own pages and its book of the birth of the Prophet, out of copyright; the article of Yerinde 2008 |

   **Begin with the leads:** `/Volumes/country-build/work/design/leads/sudan-chatgpt.md`, `/Volumes/country-build/work/design/leads/sudan-gemini.md`. ChatGPT and Gemini named them on 27 December 2026; nobody has opened them. A lead is no source: titles, authors and addresses can be wrong, and a row marked `closed` is a link at most. Each one passes the same test as every other text.

   **Then the rows that already count as in hand,** in every framed order of this folder, files of the harvest included: open each one, and write into `## Found` with page or paragraph what it says on the subject. A document that does not speak of its subject, that nobody can read, or that speaks for somebody else counts as missing from then on, and is looked for like the others. An official position never rests on a text that is silent on the matter. One study alone is no consensus.

4. **A text counts as found** when all four are true. Otherwise go on searching, and name it in the second table with what it lacks.
   - You opened it and stand at the place that speaks on the subject of the page. A text that says one sentence on it is too little: an account has 100 words or more.
   - Its holder is the holder of the label: a scholar for the academic account; the state itself or its own news agency, with a day, for an official position; the court for its finding; a member or a body of the community for an own account. A text of theirs that a scholar prints word for word counts, and the row names both; what a historian or a newspaper reports of them does not.
   - Anyone can open it, without a login and without paying.
   - Neither its title nor its address names an organisation of the hard block, and for the years since 2003 its author did not speak for a force that took part in the fighting.

   Two texts for one account are two rows; more than three are not written down. For the academic account look for three scholars, because fewer make the label `Academic debate`. A wished account gets a row when you meet its text on the way; nobody searches for one.
5. **When the 20 minutes are over and an account is not found,** write its row into the second table: the places by name, in the order in which you went, the words that you searched for and in which languages, and what came nearest. This row is what a page later tells its visitors: “The museum has found no published text of …”. An account that was found has no row there.
6. **Keep what may be kept,** as “Where an open source is looked for” says: a file in `MUSEUM_OWN_RAW` and its line in the manifest, in the shape of the lines that are there. The name of the file is the slug of the page, a hyphen, and a short word for the text.
7. **The second reader,** a fresh Sonnet that has not seen the search, gets `accounts-found.md` alone and opens the rows 1, 6, 11 and so on of the first table: `python3 -I docs/work-orders/proof.py sources fifth` prints them. For each it writes one row into `docs/work-orders/proof/D-09a-reader.md`: number, page, label, address, what the text says at that place in the reader's own words, and last “right” or what is wrong. It asks four things: does the address open; are author, title, year and licence as printed there; is the text the voice of its holder; does it say what the row says. **One wrong row:** repair it, and the reader opens the four rows after it too. **Three wrong rows or more:** the writer goes through the whole table again, and another fresh reader reads every fifth row, from row 2 on.
8. Run `python3 -I docs/work-orders/proof.py sources` again: its last three lines are now “after”. Write both, before and after, under the title of `accounts-found.md`. Ask `ground-work` once for what is missing (“Ask the ground work”): one row in `docs/work-orders/QUESTIONS.md` that points to the second table and names no page, because `proof.py` takes a page that is named there as one that waits, and only the order of the page may say that.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nobody writes a sentence of a page here, and nobody decides that a page waits: the order of the page does, after its own look.
- An organisation of the hard block is never written down, not as an author, not as a place where you looked, and not to say that it is blocked: “a source that the hard block stops” is enough, without its address.
- A living private person who is no author and no speaker of a body is not named. A child is never named.
- No book is asked for or bought, nobody writes to an author, and no account is made at any site.
- The same text may serve several pages: each page has its own row, with the place that speaks on its own subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text seems right and its author or publisher took part in the fighting since 2003, or you cannot tell;
- two bodies of one community each say that they alone speak for it: write both rows, and ask;
- a state's statement stands only on a host that is closed to us: write the link into the second table, and ask `ground-work` for a print.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources` | “no fault”: every needed account that is not in hand by the tables of the orders (107 on 53 pages today) has a row in one of the two tables, every row has all its cells, a known page, a label of its order, and a day. It prints pages, in hand and waiting, before and after |
| `python3 -I docs/work-orders/proof.py sources fifth` | “no fault”: the reader's table has a row for each fifth row, and each ends with its answer |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check` | both pass; `ingest/reports/private-lists.json` is committed |

## Hand back

“Hand back, in every order” of this folder's README. Also: the three lines before and after; the accounts found and not found, by label; the hosts that refused us.
