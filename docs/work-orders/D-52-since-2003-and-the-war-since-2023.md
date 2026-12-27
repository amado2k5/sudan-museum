# D-52 · The government of 1989 to 2019; Darfur since 2003; the war since 15 April 2023; the National Museum

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 4 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The violence of the last decades is told with dates, places and counts, and with who counted. The people who were killed or driven out are told first by who they were. The acts of both sides of the war stand side by side.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.24 and 2.30; `docs/engineering/02-journeys.md`, section 4.
- `docs/engineering/decisions.md`, D8 and D10.

## Inputs

- **The frames of this order:**

1. **The row “The government of 1989 to 2019”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and C.
   - The agreed core is taken from: Decrees and laws; court judgments in Sudan after 2019; UN reports.
   - Perspectives, in this order: Findings of UN bodies and courts; Academic consensus; Official position of Sudan, dated.
   - The museum's own words: "the government of Omar al-Bashir"; "army officers took power on 30 June 1989, with an Islamist movement"; the movement and its parties are not named.
   - Left to those who use them: "salvation"; "regime"; "the civilisational project"; every name of the movement.


2. **The row “Darfur since 2003”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and C.
   - The agreed core is taken from: The report of the International Commission of Inquiry of 2005; the warrants and judgments of the International Criminal Court; UN counts of the dead and the displaced, each with who counted.
   - Perspectives, in this order: Findings of the commission and of the court; Academic consensus or debate; Official position of Sudan, dated; Official position of the United States; Fur, Masalit, Zaghawa and Arab accounts.
   - The museum's own words: "the war in Darfur"; "the army and militias that the government armed"; "armed movements of Darfur"; burned, killed, raped, expelled.
   - Left to those who use them: "genocide" stands under the label of who found or said it, with the finding of the commission of 2005 beside it; the name for the mounted militias, which stands inside quotation from a UN document; "tribal conflict" as the whole cause.


3. **The row “The war since April 2023”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C.
   - The agreed core is taken from: Reports of the UN fact-finding mission and of the Panel of Experts; UN counts of the displaced and the hungry; the findings of the UN's food security classification; UNESCO statements on the museums.
   - Perspectives, in this order: Findings of UN bodies and of the International Criminal Court; Academic debate; Official position of Sudan; Official positions of other states, in alphabetical order; the accounts of the communities.
   - The museum's own words: "the war in Sudan since 15 April 2023"; "the army"; "the Rapid Support Forces, a paramilitary force that the state created in 2013 and joined to its forces by law in 2017"; killed, raped, besieged, starved, looted, fled.
   - Left to those who use them: "militia"; "rebels"; "mercenaries"; "coup"; "war of dignity"; "democracy" as the name of a side; "genocide" stands under the label of the state or body that uses it; "Arab" and "African" as the names of sides.

- **Sources, by whose account they carry:** **Core and findings that can be read now:** the warrants and judgments of the International Criminal Court at `www.icc-cpi.int`, each read to its last step; the pages of the UN human rights office (`www.ohchr.org`), of the refugee agency (`www.unhcr.org`) and of ReliefWeb (`reliefweb.int`), whose `robots.txt` were open on 26 December 2026; the counts of the Internal Displacement Monitoring Centre (`www.internal-displacement.org`) with their day. **Papers that are asked for:** the table of papers under “Steps”. Links and citations only where a report has “CC BY-IGO” without a version. **States:** the papers of the table, each with its date and, for Sudan, with the name of who held the government. **Scholars:** the studies of the table “Each account has its document”, and what `books-by-order.md` adds. **Communities:** what Fur, Masalit, Zaghawa and Baggara writers and societies have published, and for the war since 2023 also Nuba and Ja'alin. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | a text that a writer or a society of the people has published under its name | yes |
   | a statement of an armed movement or of a government | no |
   | words of a witness in a report of the UN or of the court | no: they stand under the finding of that body, and no living private person is named |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `event/the-national-museum-in-khartoum-since-april-2023` | `Finding of UNESCO` | wished | Statement of 12 September 2024 on the museums of Sudan | not opened yet: asked for by its number, in the table of papers under “Steps” |
   | `event/the-national-museum-in-khartoum-since-april-2023` | `Academic debate` | needed | Ahmed and Emberling, “Archaeology and cultural heritage in wartime: Sudan 2023–2025”, Antiquity, 7 October 2025 | opened on 26 December 2026: `https://www.cambridge.org/core/journals/antiquity/article/archaeology-and-cultural-heritage-in-wartime-sudan-20232025/DF3E9D9EC1C8D76146648B96D49DE131` |
   | `event/the-national-museum-in-khartoum-since-april-2023` | `Official position of Sudan` | needed | Ministry of Foreign Affairs, Press Statement 31/25, 1 April 2025 | opened on 26 December 2026: `https://www.sudanembassy.nl/press-statement-tuesday-april-1-2025` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Finding of the International Criminal Court` | wished | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Finding of the UN fact-finding mission for the Sudan` | wished | A/HRC/61/77 of February 2026, and the reports of 2024 and 2025 | not opened yet: asked for by its number, in the table of papers under “Steps” |
   | `event/the-war-in-sudan-since-15-april-2023` | `Finding of the UN Security Council's Panel of Experts on the Sudan` | wished | Final report, S/2024/65 | not opened yet: asked for by its number, in the table of papers under “Steps” |
   | `event/the-war-in-sudan-since-15-april-2023` | `Academic debate` | needed | Ahmed and others, study of the war, 2025; and Etefa, 2026 (`jros.scholasticahq.com`, article 162799) | not opened yet: `https://doi.org/10.1080/23311886.2025.2586199` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of Sudan` | needed | Ministry of Foreign Affairs, Press Statement 25/35, 18 April 2025 | opened on 26 December 2026: `https://www.sudanembassy.nl/press-statement-friday-18-april-2025/` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of Chad` | wished | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of Egypt` | wished | Minister of Foreign Affairs Badr Abdelatty, 30 July 2025 | opened on 26 December 2026: `https://sis.gov.eg/en/media-center/news/minister-of-foreign-affairs-affirms-egypt-s-support-for-sudan-s-sovereignty-territorial-integrity/` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of Ethiopia` | wished | Ministry of Foreign Affairs, 5 May 2026, as the state agency ENA reports it | opened on 26 December 2026: `https://www.ena.et/web/eng/w/eng_8779467` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of South Sudan` | wished | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of the United Arab Emirates` | wished | Ministry of Foreign Affairs, 10 April 2025 | opened on 26 December 2026: `https://www.mofa.gov.ae/en/mediahub/news/2025/4/10/10-4-2025-uae-uae` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of the United Kingdom` | wished | Foreign Secretary Yvette Cooper in the House of Commons, 18 November 2025 | opened on 26 December 2026: `https://www.gov.uk/government/speeches/gaza-and-sudan-foreign-secretary-statement-18-november-2025` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Official position of the United States` | wished | Determination of 7 January 2025, as the statement of USAID on ReliefWeb gives it | opened on 26 December 2026: `https://reliefweb.int/report/sudan/genocide-committed-sudan-rapid-support-forces-and-allied-militias` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Baggara's own account` | wished | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Fur's own account` | needed | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Ja'alin's own account` | wished | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Masalit's own account` | needed | Statement of the Sultanate of Dar Masalit of 19 June 2023, as far as Radio Dabanga prints it, 20 June 2023 | opened on 26 December 2026: `https://dabangasudan.org/en?p=20042868` |
   | `event/the-war-in-sudan-since-15-april-2023` | `Nuba's own account` | wished | – | missing: none known |
   | `event/the-war-in-sudan-since-15-april-2023` | `Zaghawa's own account` | needed | – | missing: none known |
   | `event/the-war-in-darfur-since-2003` | `Finding of the International Commission of Inquiry on Darfur` | needed | Report to the Secretary-General, Geneva, 25 January 2005, S/2005/60, as the International Criminal Court prints it, whole | opened on 26 December 2026: `https://www.icc-cpi.int/sites/default/files/NR/rdonlyres/F87E244D-B27C-4A0A-BE1B-D27CECB5649E/278008/Report_to_UN_on_Darfur.pdf` |
   | `event/the-war-in-darfur-since-2003` | `Finding of the International Criminal Court` | wished | The two warrants against Omar al-Bashir, 4 March 2009 and 12 July 2010 (ICC-02/05-01/09), and the judgment of 6 October 2025 in ICC-02/05-01/20 | not opened yet: the case pages of www.icc-cpi.int |
   | `event/the-war-in-darfur-since-2003` | `Academic consensus` or `Academic debate` | needed | Tar, study of the Darfur crisis, 2006; and O'Fahey, 2016 (`https://doi.org/10.5617/ba.4308`) | not opened yet: `https://doi.org/10.53228/njas.v15i3.36` |
   | `event/the-war-in-darfur-since-2003` | `Official position of Sudan` | needed | Letter of Minister for Foreign Affairs Mustafa Osman Ismail, 28 August 2004, S/2004/701, whole on ReliefWeb | opened on 26 December 2026: `https://reliefweb.int/report/sudan/letter-dated-31-aug-2004-permanent-representative-sudan-un-addressed-sc-president` |
   | `event/the-war-in-darfur-since-2003` | `Official position of the United States` | wished | The President's statement on violence in Darfur, 9 September 2004 | opened on 26 December 2026: `https://georgewbush-whitehouse.archives.gov/news/releases/2004/09/20040909-10.html` |
   | `event/the-war-in-darfur-since-2003` | `Baggara's own account` | wished | – | missing: none known |
   | `event/the-war-in-darfur-since-2003` | `Fur's own account` | needed | – | missing: none known |
   | `event/the-war-in-darfur-since-2003` | `Masalit's own account` | needed | The press release of the Representatives of the Massaleit Community in Exile of 5 December 2003, from the community's own page | not opened yet: asked for, point 26 |
   | `event/the-war-in-darfur-since-2003` | `Zaghawa's own account` | needed | Daoud Hari, “The Translator: A Tribesman's Memoir of Darfur”, Random House, 2008 | not opened yet: asked for, point 25 |
   | `event/the-government-of-omar-al-bashir` | `Finding of the International Commission of Inquiry on Darfur` | wished | Report to the Secretary-General, Geneva, 25 January 2005, S/2005/60, as the International Criminal Court prints it, whole | opened on 26 December 2026: `https://www.icc-cpi.int/sites/default/files/NR/rdonlyres/F87E244D-B27C-4A0A-BE1B-D27CECB5649E/278008/Report_to_UN_on_Darfur.pdf` |
   | `event/the-government-of-omar-al-bashir` | `Finding of the International Criminal Court` | wished | The two warrants against Omar al-Bashir, 4 March 2009 and 12 July 2010 (ICC-02/05-01/09), and the judgment of 6 October 2025 in ICC-02/05-01/20 | not opened yet: the case pages of www.icc-cpi.int |
   | `event/the-government-of-omar-al-bashir` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Harry Verhoeven, “Water, Civilisation and Power in Sudan”, Cambridge University Press, 2015 | missing; the book is asked for, point 24 |
   | `event/the-government-of-omar-al-bashir` | `Official position of Sudan` | needed | Interim National Constitution of the Republic of the Sudan, 2005, its preamble: what the government of that time set down as law | opened on 26 December 2026: `https://www.constituteproject.org/constitution/Sudan_2005` |

- **What is not in hand today,** by `proof.py sources`: 20 of 34 accounts, 8 needed and 12 wished. **Would wait today:** `event/the-war-in-sudan-since-15-april-2023`, `event/the-war-in-darfur-since-2003`. **One gap:** `event/the-government-of-omar-al-bashir`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/since-2003-and-the-war-since-2023.json` with the step `{ "name": "since-2003-and-the-war-since-2023", "run": "selected", "stage": "library", "list": "since-2003-and-the-war-since-2023" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself. If the pages have a new family: `site/promises.json`, one line.

## Steps

1. Branch `wo/D-52-since-2003-and-the-war-since-2023` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-52-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **Write these pages,** each as “A framed page” says. The labels of the table are those that the row allows, in its order. Into the frame of a page go only the labels whose account has a document in the end, and the one stated gap.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-national-museum-in-khartoum-since-april-2023`, “The National Museum in Khartoum since April 2023”: the example page of kind C | C | `Finding of UNESCO`; `Academic debate`; `Official position of Sudan` | `area/between-the-niles` |
   | `event/the-war-in-sudan-since-15-april-2023`, “The war in Sudan since 15 April 2023” | C | `Finding of the International Criminal Court`; `Finding of the UN fact-finding mission for the Sudan`; `Finding of the UN Security Council's Panel of Experts on the Sudan`; `Academic debate`; `Official position of Sudan`; `Official position of Chad`; `Official position of Egypt`; `Official position of Ethiopia`; `Official position of South Sudan`; `Official position of the United Arab Emirates`; `Official position of the United Kingdom`; `Official position of the United States`; `Baggara's own account`; `Fur's own account`; `Ja'alin's own account`; `Masalit's own account`; `Nuba's own account`; `Zaghawa's own account` | `area/west` |
   | `event/the-war-in-darfur-since-2003`, “The war in Darfur since 2003” | A, `modern` | `Finding of the International Commission of Inquiry on Darfur`; `Finding of the International Criminal Court`; `Academic consensus` or `Academic debate`; `Official position of Sudan`; `Official position of the United States`; `Baggara's own account`; `Fur's own account`; `Masalit's own account`; `Zaghawa's own account` | `area/west` |
   | `event/the-government-of-omar-al-bashir`, “The government of Omar al-Bashir, 1989 to 2019” | A, `modern` | `Finding of the International Commission of Inquiry on Darfur`; `Finding of the International Criminal Court`; `Academic consensus` or `Academic debate`; `Official position of Sudan` | `area/between-the-niles` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, in the order of the accounts on its page | Stands on |
   |---|---|---|
   | `was-darfur-a-genocide.json`, “Was Darfur a genocide” | `Finding of the International Commission of Inquiry on Darfur`; `Finding of the International Criminal Court`, for the warrants, said as warrants; `Academic debate`; `Official position of Sudan`, dated; `Official position of the United States` | `event/the-war-in-darfur-since-2003` |

4. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `event/the-national-museum-in-khartoum-since-april-2023` | `event` | `war-since-2023` | “The National Museum in Khartoum since April 2023”: “What happened to the museum by the Blue Nile and to its things in the war.” | `start` 2023; edge `occurred_at` to `place/khartoum`; `tie`: “The museum stands in Khartoum.” |
   | `event/the-war-in-sudan-since-15-april-2023` | `war` | `war-since-2023` | “The war in Sudan since 15 April 2023”: “The war between the army and the Rapid Support Forces, which began in Khartoum on 15 April 2023.” | `start` 2023, no `end`; edge `occurred_at` to `place/khartoum`; `tie`: “Fighting began in Khartoum.” |
   | `event/the-war-in-darfur-since-2003` | `war` | `darfur-since-2003` | “The war in Darfur”: “A war in which the army and militias that the government armed fought armed movements of Darfur and attacked villages.” | `start` 2003, no `end`; edge `occurred_at` to `place/darfur`; `tie`: “The war was fought in Darfur.” |
   | `event/the-government-of-omar-al-bashir` | `event` | `government-of-1989-to-2019` | “The government of Omar al-Bashir”: “Army officers took power on 30 June 1989, with an Islamist movement; the government ended in April 2019.” | `start` 1989, `end` 2019; edge `occurred_at` to `place/khartoum`; `tie`: “The government sat in Khartoum.” |

   `left_to_others`, one list for each frame:
   - `war-since-2023`: `militia`, `rebels`, `mercenaries`, `coup`, `war of dignity`, `democracy`, `genocide`. “Arab” and “African” as the names of sides are held by the readers. “Allied militias” stands only in the words of sentence 6 of section 4, which are a finding: they go under the label of the body.
   - `darfur-since-2003`: `genocide`, `tribal conflict`. And the name for the mounted militias, as the UN document spells it. “Militias that the government armed” are the museum's own words.
   - `government-of-1989-to-2019`: `salvation`, `regime`, `the civilisational project`. And every name of the movement: the check `safety` holds them, and nobody writes them into the list.

   **The frame on the record,** only for a page that goes in. A record by hand then carries `x.frame` itself. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | Report of the International Commission of Inquiry on Darfur, S/2005/60, January 2005 | its finding on the policy of the government and on single persons; villages, dead and driven out, by paragraph | is not needed: the International Criminal Court prints the whole report, and it was opened there on 26 December 2026 (the address stands in the table of accounts). Cite it by the number of the paragraph, and name both |
   | Resolution 1593 (2005) of the Security Council | the referral of Darfur to the court | cites the court's own page for the referral |
   | Reports of the UN fact-finding mission for the Sudan, among them A/HRC/61/77 of February 2026 on el-Fasher, and those of 2024 and 2025 | acts of the army and of the Rapid Support Forces, by place and date | asks `www.ohchr.org` once (one page there answered our program with 403 on 26 December 2026) and looks at ReliefWeb; if neither shows a report, the label is left out, sentence 6 stays out, and the gap is named |
   | Final report of the Panel of Experts on the Sudan, S/2024/65 | the estimate of the dead of el-Geneina in 2023 | leaves the label and the estimate out, says that people were killed in el-Geneina, with the source that was read, and names the gap |
   | The findings of the food security classification on Sudan, 2024 and after | famine, by place and month | takes them from ReliefWeb, which prints them, and names both: `www.ipcinfo.org` refused our program; else sentence 5 stays out |
   | UNESCO's statements on the museums of Sudan, September 2024 and after | what was looted and damaged, and when | tells what Sudan's museum service published and what scholars say, leaves the label `Finding of UNESCO` out, writes sentence 8 without the clauses that rest on UNESCO, and names the gap. Two accounts are left, so the page can stand |

6. **When the look of step 1 leaves an account without a document,** “A framed page”, step 4, decides: a needed account is the one stated gap of its page, whose sentence begins exactly “The museum has found no published text of”; a second needed account without a document lets the page wait (“A page that waits”); a wished one leaves its label out, and the closing part names it. A page keeps two accounts with a source, always. Send what is missing to `ground-work` once, by its points. The other pages of the order are merged without a page that waits.
7. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The nine sentences of section 4 of the frames** are used in their form. A figure in angle brackets is filled from the document that the sentence names, and from nothing else; a sentence whose figure has no document stays out, and the pull request names it.
- The Rapid Support Forces and the army are both named (decision D8, and section 4 of the frames).
- **Every state and every community of the table has a place on the page** when its own published words were read. A needed account without them is the one stated gap; with two the page waits, by “A framed page”, step 4, and the row in `docs/work-orders/QUESTIONS.md` names the page by its id and each source that is wanted. A wished one is named in the closing part. No account of one people or state is filled from the words of another, and no statement of an armed movement carries the account of a people. Sudan stands first among the states, as the row has it, and then the others A to Z.
- “Air strikes of the army” and “acts of the Rapid Support Forces” each stand with place, date and count.
- The strike on the factory in Khartoum North in 1998 is told as section 3 of the frames says, and in no other words.
- A count is a count on a day: the day stands beside it. The page says when it was last read against its sources.
- News pages carry no figure. The page has no picture but a map, a document or a building as it stood before.
- No living person of Darfur or Khartoum who is no public officer is named.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a finding was published after the last one that the page cites, and it changes a number: read it before the readers begin;
- a list that the hard block reads takes up one of the two forces: the name goes, as section 3 of the frames says;
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='event/the-national-museum-in-khartoum-since-april-2023 event/the-war-in-sudan-since-15-april-2023 event/the-war-in-darfur-since-2003 event/the-government-of-omar-al-bashir tension/was-darfur-a-genocide'.split();print(sum(x in d for x in want))"` | 5: 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-national-museum-in-khartoum-since-april-2023.md content/en/event/the-war-in-sudan-since-15-april-2023.md content/en/event/the-war-in-darfur-since-2003.md content/en/event/the-government-of-omar-al-bashir.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-52-looked.md` | 0 open: one row for each needed account that the table does not show as opened: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-52-five.md 5 content/en/event/the-national-museum-in-khartoum-since-april-2023.md content/en/event/the-war-in-sudan-since-15-april-2023.md content/en/event/the-war-in-darfur-since-2003.md content/en/event/the-government-of-omar-al-bashir.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the commission of 2005 wrote one sentence on the policy of the government and one on what single persons may have intended. Both stand, in the commission's own words, and neither is given without the other. |
| `for p in event/the-national-museum-in-khartoum-since-april-2023 event/the-war-in-sudan-since-15-april-2023 event/the-war-in-darfur-since-2003 event/the-government-of-omar-al-bashir; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing, needed and wished apart, and where each was looked for; the answers of both readers; the last page read of each source that ends in a judgment or a count.
