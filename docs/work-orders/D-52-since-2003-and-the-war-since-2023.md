# D-52 · The government of 1989 to 2019; Darfur since 2003; the war since 15 April 2023; the National Museum

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-66 for the quiet dress |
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

- **Sources, by whose account they carry:** **Core and findings that can be read now:** the warrants and judgments of the International Criminal Court at `www.icc-cpi.int`, each read to its last step; the pages of the UN human rights office (`www.ohchr.org`), of the refugee agency (`www.unhcr.org`) and of ReliefWeb (`reliefweb.int`), whose `robots.txt` were open on 26 December 2026; the counts of the Internal Displacement Monitoring Centre (`www.internal-displacement.org`) with their day. **Papers that are asked for:** the table of papers under “Steps”. Links and citations only where a report has “CC BY-IGO” without a version. **States:** the statements of Sudan with their date and the name of who held the government; the United States' statements of 9 September 2004 and of January 2025; statements of Chad, Egypt, Ethiopia, South Sudan, the United Arab Emirates and the United Kingdom, each on a page of that state. **Scholars:** the open studies that `books-by-order.md` lists. **Communities:** what Fur, Masalit, Zaghawa and Baggara writers and societies have published, and for the war since 2023 also Nuba and Ja'alin. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | a text that a writer or a society of the people has published under its name | yes |
   | a statement of an armed movement or of a government | no |
   | words of a witness in a report of the UN or of the court | no: they stand under the finding of that body, and no living private person is named |

- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/since-2003-and-the-war-since-2023.json` with the step `{ "name": "since-2003-and-the-war-since-2023", "run": "selected", "stage": "library", "list": "since-2003-and-the-war-since-2023" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself.

## Steps

1. Branch `wo/D-52-since-2003-and-the-war-since-2023` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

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

   **The frame on the record.** A record by hand carries `x.frame` itself. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | Report of the International Commission of Inquiry on Darfur, S/2005/60, January 2005 | its finding on the policy of the government and on single persons; villages, dead and driven out, by paragraph | gives what the International Criminal Court prints of it, and names both; the label `Finding of the International Commission of Inquiry on Darfur` stands only when the commission's own words were read there; sentence 2 of section 4 stays without the clause that no document fills |
   | Resolution 1593 (2005) of the Security Council | the referral of Darfur to the court | cites the court's own page for the referral |
   | Reports of the UN fact-finding mission for the Sudan, among them A/HRC/61/77 of February 2026 on el-Fasher, and those of 2024 and 2025 | acts of the army and of the Rapid Support Forces, by place and date | reads them at `www.ohchr.org`; if a report is only a link to the closed site, the label is left out, sentence 6 stays out, and the gap is named |
   | Final report of the Panel of Experts on the Sudan, S/2024/65 | the estimate of the dead of el-Geneina in 2023 | leaves the label and the estimate out, says that people were killed in el-Geneina, with the source that was read, and names the gap |
   | The findings of the food security classification on Sudan, 2024 and after | famine, by place and month | takes them from ReliefWeb, which prints them, and names both: `www.ipcinfo.org` refused our program; else sentence 5 stays out |
   | UNESCO's statements on the museums of Sudan, September 2024 and after | what was looted and damaged, and when | tells what Sudan's museum service published and what scholars say, leaves the label `Finding of UNESCO` out, writes sentence 8 without the clauses that rest on UNESCO, and names the gap. Two accounts are left, so the page can stand |

6. For every account of a row that has no source of its holder, do what “A framed page”, step 4, says: one gap may stand under its label with its one sentence, and a page with two gaps waits. Ask `ground-work` once for the sources that are missing. The other pages of the order are merged without a page that waits.
7. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The nine sentences of section 4 of the frames** are used in their form. A figure in angle brackets is filled from the document that the sentence names, and from nothing else; a sentence whose figure has no document stays out, and the pull request names it.
- The Rapid Support Forces and the army are both named (decision D8, and section 4 of the frames).
- **Every state and every community of the table has a place on the page:** its own published words under its label. One of them may be a gap with its sentence; with two the page waits, by “A framed page”, step 4, and the row in `docs/work-orders/QUESTIONS.md` names each source that is wanted. No account of one people or state is filled from the words of another, and no statement of an armed movement carries the account of a people. Sudan stands first among the states, as the row has it, and then the others A to Z.
- “Air strikes of the army” and “acts of the Rapid Support Forces” each stand with place, date and count.
- The strike on the factory in Khartoum North in 1998 is told as section 3 of the frames says, and in no other words.
- A count is a count on a day: the day stands beside it. The page says when it was last read against its sources.
- News pages carry no figure. The page has no picture but a map, a document or a building as it stood before.
- No living person of Darfur or Khartoum who is no public officer is named.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the statements of the United States cannot be read: `www.state.gov` and `2001-2009.state.gov` refused our program on 26 December 2026. Look at `www.govinfo.gov` and `georgewbush-whitehouse.archives.gov`, which were open; else that account is a gap;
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
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-52-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the commission of 2005 wrote one sentence on the policy of the government and one on what single persons may have intended. Both stand, in the commission's own words, and neither is given without the other. |
| `for p in event/the-national-museum-in-khartoum-since-april-2023 event/the-war-in-sudan-since-15-april-2023 event/the-war-in-darfur-since-2003 event/the-government-of-omar-al-bashir; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
