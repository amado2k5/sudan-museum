# D-01 · The base lists

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | the thin slice (merged as pull request 12). It needs no harvest and can be done now |
| May run beside | D-66, which writes other files |
| Model | Sonnet |
| Size | 14 rings, 5 directions, 14 holders, 28 sources; 47 files of the slice (counted with `wc -l < ingest/own-manifest.jsonl`) |
| Second reader | no |

## Goal

The museum has its fourteen rings with their years, its five directions with their chief places, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor finds the same rings and directions on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 1.2, 2.3, 2.5, 2.6 and 4.
- `schema/periods.json`, `schema/rings.json`, `schema/areas.json`, `schema/admin.json`, `schema/holders.json`, `schema/sources.json`: the slice's rows, which stay.
- The engine's `tools/ingest/lib/chronology.ts`, `tools/ingest/base.ts`, `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the code that reads the files of this order.
- “The engine” and “Work folders” of this folder's README.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a ring, `schema/periods.json`: `{"n":9,"id":"period/christian-kingdoms","label":"The Christian kingdoms: Nobadia, Makuria, Alwa","start":543,"end":1500,…}`.
- Example of a holder, `schema/holders.json`: `{"id":"holder/museum-of-islamic-art-cairo","label":"Museum of Islamic Art, Cairo","city":"Cairo","country":"Egypt","wikidata":"Q3330629",…}`; of a source, the row of `source/wikidata` in `schema/sources.json`.
- The harvest of Sudan had NOT STARTED on 26 December 2026. This order reads nothing of it.
- Not to be touched: `data/` by hand (the step `base` writes it), `ingest/selected/first.json`.

## Steps

1. Branch `wo/D-01-base-lists` from `main`. Get the engine as “The engine” of the README says.
2. The 47 files that `ingest/own-manifest.jsonl` names are kept in `/Volumes/country-build/work/sudan/own/`. Check them, and fetch nothing: each `local_path` is there and its `sha256` is that of the manifest. A file that is missing or differs is a question, not a new fetch.
3. **Write the fourteen rows of `chapters`** in `schema/periods.json`, `n` 1 to 14, letter by letter as they stand here. Every year, line and note is final. Each was read on 26 December 2026 in the article that its `note` names. A ring without an end has `"end":null`.

   ```json
   {"n":1,"id":"period/first-people","label":"The first people and the first potters","long":"The age in which people lived along the Nile and in a greener desert by hunting, fishing and gathering, and then made pots and kept cattle.","start":-50000,"end":-3800,"deep":true,"shown_start":"the first people","src":{"start":{"wikidata":"Q135028","label":"Nubia","note":"The article “Nubia” of the English Wikipedia (revision 1391445555) says of the site Affad 23, in the south of the Dongola Reach, that its camps and gathering places are some 50,000 years old. The island of Sai has older finds, for which no article that the museum read gives a year."},"end":{"wikidata":"Q1049","label":"Sudan","note":"The article “Sudan” of the English Wikipedia (revision 1391143436) gives about 3800 to 3100 BC for the A-Group culture."}}}
   {"n":2,"id":"period/before-kerma","label":"Before Kerma: the A-Group and its neighbours","long":"The age of the people whom archaeologists call the A-Group, between the First and the Second Cataract, and of the settlement at Kerma before its kings.","start":-3800,"end":-2500,"src":{"start":{"wikidata":"Q1049","label":"Sudan","note":"The article “Sudan” of the English Wikipedia (revision 1391143436) gives about 3800 to 3100 BC for the A-Group culture."},"end":{"wikidata":"Q1739282","label":"Kerma culture","note":"The article “Kerma culture” of the English Wikipedia (revision 1391917363) says that it developed from around 2500 BC."}}}
   {"n":3,"id":"period/kerma","label":"Kerma and its neighbours","long":"The age in which kings ruled from Kerma, near the Third Cataract, and other peoples lived north, east and west of them.","start":-2500,"end":-1500,"src":{"start":{"wikidata":"Q1739282","label":"Kerma culture","note":"The article “Kerma culture” of the English Wikipedia (revision 1391917363) says that it developed from around 2500 BC."},"end":{"wikidata":"Q1739282","label":"Kerma culture","note":"The article “Kerma culture” of the English Wikipedia (revision 1391917363) ends the time of the kings of Kerma about 1500 BC; “Kingdom of Kush” (revision 1393229463) begins the Egyptian rule in 1500 BC, and in another place in 1550 BC."}}}
   {"n":4,"id":"period/under-the-kings-of-egypt","label":"Under the kings of Egypt","long":"The age in which the kings of Egypt ruled the Nile valley of Nubia through an officer whom they called the King's Son of Kush.","start":-1500,"end":-1070,"src":{"start":{"wikidata":"Q1739282","label":"Kerma culture","note":"The article “Kerma culture” of the English Wikipedia (revision 1391917363) ends the time of the kings of Kerma about 1500 BC; “Kingdom of Kush” (revision 1393229463) begins the Egyptian rule in 1500 BC, and in another place in 1550 BC."},"end":{"wikidata":"Q241790","label":"Kingdom of Kush","note":"The article “Kingdom of Kush” of the English Wikipedia (revision 1393229463) says that much of Nubia was under Egyptian rule in the time of the New Kingdom, 1550 to 1070 BC."}}}
   {"n":5,"id":"period/after-the-new-kingdom","label":"After the New Kingdom: the centuries with few written records","long":"The centuries after Egypt's rule, of which few written records are known, and in which the first burials at el-Kurru were made.","start":-1070,"end":-780,"src":{"start":{"wikidata":"Q241790","label":"Kingdom of Kush","note":"The article “Kingdom of Kush” of the English Wikipedia (revision 1393229463) says that much of Nubia was under Egyptian rule in the time of the New Kingdom, 1550 to 1070 BC."},"end":{"wikidata":"Q542882","label":"List of monarchs of Kush","note":"The article “List of monarchs of Kush” of the English Wikipedia (revision 1389413526) says that the kingdom was established under Alara about 780 BCE. The article “Napata” (revision 1393229846) counts the time of Napata from about 750 BC."}}}
   {"n":6,"id":"period/kush-at-napata","label":"Kush at Napata","long":"The age in which the kings of Kush were buried near Napata; for a time they ruled Egypt too.","start":-780,"end":-270,"src":{"start":{"wikidata":"Q542882","label":"List of monarchs of Kush","note":"The article “List of monarchs of Kush” of the English Wikipedia (revision 1389413526) says that the kingdom was established under Alara about 780 BCE. The article “Napata” (revision 1393229846) counts the time of Napata from about 750 BC."},"end":{"wikidata":"Q743282","label":"Napata","note":"The article “Napata” of the English Wikipedia (revision 1393229846) ends the time of Napata in 270 BC, when the kings were buried at Meroe and no longer there."}}}
   {"n":7,"id":"period/kush-at-meroe","label":"Kush at Meroe","long":"The age in which the kings and queens of Kush were buried at Meroe, and their language was written in its own letters.","start":-270,"end":350,"src":{"start":{"wikidata":"Q743282","label":"Napata","note":"The article “Napata” of the English Wikipedia (revision 1393229846) ends the time of Napata in 270 BC, when the kings were buried at Meroe and no longer there."},"end":{"wikidata":"Q241790","label":"Kingdom of Kush","note":"The article “Kingdom of Kush” of the English Wikipedia (revision 1393229463) gives about 350 as the end of the kingdom. It tells of a campaign of King Ezana of Aksum after 340."}}}
   {"n":8,"id":"period/after-meroe","label":"After Meroe","long":"The two centuries between the end of Kush and the baptism of the king of Nobadia, known above all from the burial mounds of its rulers.","start":350,"end":543,"src":{"start":{"wikidata":"Q241790","label":"Kingdom of Kush","note":"The article “Kingdom of Kush” of the English Wikipedia (revision 1393229463) gives about 350 as the end of the kingdom. It tells of a campaign of King Ezana of Aksum after 340."},"end":{"wikidata":"Q568523","label":"Nobatia","note":"The article Nobatia of the English Wikipedia, in its revision 1374818235, says that the kingdom became Christian in 543."}}}
   … the slice's row of `period/christian-kingdoms`, unchanged: 543 to 1500 …
   {"n":10,"id":"period/sultanates","label":"The sultanates: the Funj at Sennar, Darfur, Taqali","long":"The age in which the Funj sultans ruled from Sennar, the Keira sultans in Darfur, and other rulers in the Nuba Mountains, on the White Nile and on the coast.","start":1500,"end":1821,"src":{"start":{"wikidata":"Q449639","label":"Alodia","note":"The article Alodia of the English Wikipedia, in its revision 1389442622, says that Soba had fallen by around 1500. The Funj sultanate was established in 1504 (the article “Funj Sultanate”, revision 1389472835); the ring begins where the one before it ends, so that no year lies between them."},"end":{"wikidata":"Q1475713","label":"Funj Sultanate","note":"The article “Funj Sultanate” of the English Wikipedia (revision 1389472835) says that Egypt conquered it on 14 June 1821. Darfur kept its own sultans until 1874 and had one again from 1898 to 1916 (the article “Sultanate of Darfur”, revision 1392547541)."}}}
   {"n":11,"id":"period/turkish-and-egyptian-rule","label":"Turkish and Egyptian rule","long":"The age in which Egypt's governors ruled from Khartoum, from 14 June 1821 to 26 January 1885.","start":1821,"end":1885,"src":{"start":{"wikidata":"Q1475713","label":"Funj Sultanate","note":"The article “Funj Sultanate” of the English Wikipedia (revision 1389472835) says that Egypt conquered it on 14 June 1821. Darfur kept its own sultans until 1874 and had one again from 1898 to 1916 (the article “Sultanate of Darfur”, revision 1392547541)."},"end":{"wikidata":"Q3125368","label":"Mahdist State","note":"The article “Mahdist State” of the English Wikipedia (revision 1391672553) gives 26 January 1885 for the fall of Khartoum."}}}
   {"n":12,"id":"period/mahdist-state","label":"The Mahdist state","long":"The age of the Mahdist state, whose seat was Omdurman, from 26 January 1885 to the agreement of January 1899.","start":1885,"end":1899,"src":{"start":{"wikidata":"Q3125368","label":"Mahdist State","note":"The article “Mahdist State” of the English Wikipedia (revision 1391672553) gives 26 January 1885 for the fall of Khartoum."},"end":{"wikidata":"Q541455","label":"Anglo-Egyptian Sudan","note":"The article “Anglo-Egyptian Sudan” of the English Wikipedia (revision 1393385502) gives 19 January 1899 for the agreement between Britain and Egypt; the article “Mahdist State” has 18 January. The battle of Omdurman was fought on 2 September 1898."}}}
   {"n":13,"id":"period/british-and-egyptian-rule","label":"British and Egyptian rule","long":"The age in which Britain and Egypt ruled under the agreement of 1899, from 19 January 1899 to the end of 1955.","start":1899,"end":1956,"src":{"start":{"wikidata":"Q541455","label":"Anglo-Egyptian Sudan","note":"The article “Anglo-Egyptian Sudan” of the English Wikipedia (revision 1393385502) gives 19 January 1899 for the agreement between Britain and Egypt; the article “Mahdist State” has 18 January. The battle of Omdurman was fought on 2 September 1898."},"end":{"wikidata":"Q541455","label":"Anglo-Egyptian Sudan","note":"The article “Anglo-Egyptian Sudan” of the English Wikipedia (revision 1393385502) says that Sudan became an independent republic on 1 January 1956."}}}
   {"n":14,"id":"period/republic","label":"The Republic","long":"The age of the independent republic, from 1 January 1956 to the present.","start":1956,"end":null,"src":{"start":{"wikidata":"Q541455","label":"Anglo-Egyptian Sudan","note":"The article “Anglo-Egyptian Sudan” of the English Wikipedia (revision 1393385502) says that Sudan became an independent republic on 1 January 1956."}}}
   ```

4. **The other keys of the file,** also final:
   - `first_sure_year` 1821: from this year on the limits are known to the year. The limits before it print with “c.”. It stays as the slice has it.
   - `first_dated_year` 543: it stays too. A bare year before it prints with “c.”.
   - `first_days` {"1821":[6,14],"1885":[1,26],"1899":[1,19],"1956":[1,1]}: the days of the notes above.
   - `about`: say in it what these keys mean and that the cut into rings is the museum's own.
   - `words`:

   ```json
   [["khormusan|halfan|qadan|khartoum mesolithic","period/first-people"],["a-group|pre-kerma","period/before-kerma"],["(?<!pre-)kerma (culture|period)|c-group|pan-grave","period/kerma"],["viceroy of kush|new kingdom","period/under-the-kings-of-egypt"],["napatan|twenty-fifth dynasty|25th dynasty","period/kush-at-napata"],["(?<!post-)meroitic","period/kush-at-meroe"],["post-meroitic|ballana|x-group","period/after-meroe"],["christian nubia|makuria|nobadia|nobatia|alodia|alwa","period/christian-kingdoms"],["funj|keira|taqali","period/sultanates"],["turkiyya|turkish sudan|turco-egyptian","period/turkish-and-egyptian-rule"],["mahdist|mahdiyya","period/mahdist-state"],["anglo-egyptian sudan|condominium","period/british-and-egyptian-rule"],["republic of the sudan","period/republic"]]
   ```

5. **Rings that stand at one time.** Add the key `beside` to three rows of `schema/rings.json`, because Darfur had its own sultans until 1874 and from 1898 to 1916, and Taqali its own rulers until 1884 (the articles “Sultanate of Darfur”, revision 1392547541, and “Taqali”, revision 1388355119): `turkish-and-egyptian-rule`, `mahdist-state` and `british-and-egyptian-rule` each get `"beside":["sultanates"]`; the row `sultanates` gets `"beside":["turkish-and-egyptian-rule","mahdist-state","british-and-egyptian-rule"]`. A record with a year after 1821 goes to the later ring by its year; a sultan of Darfur after 1821 gets the edge `in_period` to `period/sultanates` in D-04. D-66 prints the sentence.
6. **The chief place of each direction,** as the key `chief` of its row in `schema/areas.json`: `{"place":"place/<slug>","label":"…","why":"…","src":"source/wikipedia-en","at":"…"}`. The rule is one for all five: the seat of a state of that direction, or, where the direction had none of its own, its chief port. The five, each read on 26 December 2026:

   | Direction | `place` | `label` | `why` | `at` |
   |---|---|---|---|---|
   | `area/north` | `place/old-dongola` | Old Dongola | the seat of the kings of Makuria | the article Makuria, revision 1392667214 |
   | `area/east` | `place/suakin` | Suakin | for centuries the chief port of the region | the article Suakin, revision 1391419516 |
   | `area/between-the-niles` | `place/sennar` | Sennar | the seat of the Funj sultans | the article Sennar, revision 1390910262 |
   | `area/south` | `place/kodok` | Kodok, once called Fashoda | the seat of the Shilluk kings | the article Shilluk Kingdom, revision 1381497390 |
   | `area/west` | `place/el-fasher` | El Fasher | the seat of the sultans of Darfur from 1792 | the article Sultanate of Darfur, revision 1392547541 |

   Change the sentence of `about` that says that no chief place is named yet. `units` stays empty: D-02 fills it.
7. `schema/holders.json`: the slice's row and these thirteen. The ids of the first nine are those of the engine's `contracts/objects.md`, section 5: the importer of D-05 stops when one is missing. `url` is read from the item of Wikidata (P856, “official website”).

   | `id` | `label` | `city`, `country` | `wikidata` | `source` |
   |---|---|---|---|---|
   | `holder/metropolitan-museum-of-art` | The Metropolitan Museum of Art | New York, United States | Q160236 | `source/met` |
   | `holder/walters-art-museum` | The Walters Art Museum | Baltimore, United States | Q210081 | `source/walters` |
   | `holder/cleveland-museum-of-art` | The Cleveland Museum of Art | Cleveland, United States | Q657415 | `source/cleveland` |
   | `holder/art-institute-of-chicago` | Art Institute of Chicago | Chicago, United States | Q239303 | `source/aic` |
   | `holder/minneapolis-institute-of-art` | Minneapolis Institute of Art | Minneapolis, United States | Q1700481 | `source/mia` |
   | `holder/cooper-hewitt` | Cooper Hewitt, Smithsonian Design Museum | New York, United States | Q1129820 | `source/smithsonian` |
   | `holder/smithsonian-american-art-museum` | Smithsonian American Art Museum | Washington, United States | Q1192305 | `source/smithsonian` |
   | `holder/national-museum-of-asian-art` | National Museum of Asian Art | Washington, United States | Q105749808 | `source/smithsonian` |
   | `holder/wellcome-collection` | Wellcome Collection | London, United Kingdom | Q7981191 | `source/wellcome` |
   | `holder/sudan-national-museum` | Sudan National Museum | Khartoum, Sudan | Q643453 | `source/wikidata` |
   | `holder/egyptian-museum-of-berlin` | Egyptian Museum of Berlin | Berlin, Germany | Q254156 | `source/wikidata` |
   | `holder/state-museum-of-egyptian-art-munich` | State Museum of Egyptian Art | Munich, Germany | Q464872 | `source/wikidata` |
   | `holder/nubian-museum-aswan` | Nubian Museum | Aswan, Egypt | Q2354677 | `source/wikidata` |

   A further holder gets its row in the order that first names it: D-05, D-55 or D-80.
8. `schema/sources.json`: 28 rows, the slice's ten and these eighteen, each with the licence words as its own page prints them (`terms`), read after its robots file: `source/met`, `source/walters`, `source/cleveland`, `source/aic`, `source/mia`, `source/smithsonian`, `source/wellcome`; `source/pleiades`, `source/al-thurayya`, `source/wikimedia-commons`, `source/nasa`; `source/copernicus-dem`, `source/esa-worldcover`, `source/openstreetmap`, `source/natural-earth`, `source/geoboundaries`, with the credits of the engine's `contracts/maps.md`, section 3; `source/hdx`, `source/zenodo`. Books and articles get their records from D-08.
9. **Four files that the importers and checks read, in the shape of the code.**
   - `schema/states.json`: `about` and five empty lists, `line`, `dynasties`, `eras`, `others`, `out`. D-04 fills them.
   - `schema/caution.json`: this file leaves people **out**; it flags nobody. Three patterns are needed, because a missing one matches everybody. “(?!)” matches nothing: `{"about":"This museum leaves no person and no event out by the words of a description. Who is left out by name stands in leave_out of ingest/wikidata.json.","keep":[],"person_desc":"(?!)","person_occupation":"(?!)","event_desc":"(?!)"}`.
   - `schema/first-rank.json`: `about`, `person` [], `event` [], `monument` []. The engine gives importance 1 among these classes to its slugs alone; D-04 fills it.
   - `schema/former.json`: `{"about":"Former addresses of this museum, and the record that took the place of each.","former":{},"gone":{}}`.
10. **One message to `ground-work`,** as “Ask the ground work” says, unless the same request has been answered since. Some of it was asked on 26 December 2026 in `/Volumes/LaCie/country-museums/REQUESTS-pakistan-yemen-sudan-algeria.md`: read that file first, and name only what is new. The whole list:
   - Everything of `index/` for Sudan: the compact file, the six lists of `must-not-miss/`, the gazetteer; the entity files of Wikidata with labels.
   - Outlines of the 18 states of Sudan and of the 10 states of South Sudan as they were in 2011, with a licence that the engine opens; Pleiades and al-Thurayya for the Nile valley; the extract of OpenStreetMap for Sudan **and for South Sudan**, because the museum tells the south to 9 July 2011; Copernicus heights, ESA WorldCover and Natural Earth for the frame 21.5 to 39 east, 3 to 23.5 north.
   - Lines that can be cited for the Hala'ib Triangle and Bir Tawil (22° north and the administrative line of 1902), for Abyei (the award of 22 July 2009) and for al-Fashaga, each with its licence.
   - The objects of this land in the open collections: the Metropolitan Museum, the Walters, Cleveland, Chicago, Minneapolis, the Smithsonian, Wellcome, and the Penn Museum, which dug at Karanog, Buhen and Areika.
   - Old Nubian and Meroitic texts with their editions; the open volumes of the journals “Sudan & Nubia” and “Dotawo”; open reports on Kerma, Napata, Meroe and Old Dongola.
   - A free text in Nobiin, Beja, Fur, Zaghawa, Dinka, Nuer and Sudanese Arabic, with its source.
   - For each community of orders D-30a to D-30d a source in which it speaks for itself.
   - The documents of the UN, the courts and the states that orders D-50a to D-52 name, as text.
11. The note in `data/area/schema-00.jsonl` says that an area is “not an administrative one”. The sentence stands in the engine, `tools/ingest/base.ts`, for every museum, and is true here: a direction is no unit of government. Leave it. But the five directions follow the outlines of states from D-02 on: write a row for `engine` into `docs/work-orders/QUESTIONS.md` that asks for the note from the museum's own `schema/areas.json`.
12. Run the step `base`: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`. Then `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`. The label of a ring is that of `schema/rings.json`, letter by letter.
- The text of each ring and its records belong to D-10 to D-19d. Until then the page of a ring is a list with its own sentence for an empty panel.
- No place is ranked by its distance from Khartoum (decision D11 of the museum). Khartoum is no chief place of a direction.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source that you open states another year than the `note` that names it: write both into the question, and leave the year of this order;
- the engine cannot be fetched (README, “The engine”).

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py base` | 14 rings in order, the last without an end, each beginning where the one before it ends; 14 holders and 28 sources, and the `source` of each holder has its row; five lists in `schema/states.json`; three patterns that match nothing; five chief places; 47 of 47 own files |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl data/source/schema-00.jsonl` | 14, 5, 14 and 28 lines |
| `grep -o 'href="/ring/[a-z-]*/"' dist/ring/index.html` piped to `sort -u` and `wc -l` | 14 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the text of the message to `ground-work`.
