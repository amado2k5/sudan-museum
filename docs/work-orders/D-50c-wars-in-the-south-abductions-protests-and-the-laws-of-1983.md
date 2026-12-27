# D-50c · The wars in the south and the famines; the abductions; the protests; the laws of September 1983

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 9 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The hardest pages of the Republic before 2003 tell dates, places and counts, with who counted, and let each side speak under its label. No page gives a verdict, and no page turns people into figures alone.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.24 and 2.30; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The wars in the south, 1955 to 1972 and 1983 to 2005; the famines of 1988 and 1998”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The agreements of Addis Ababa (1972) and Naivasha (2005); UN counts with who counted.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus; Official positions of Sudan (dated) and South Sudan; the accounts of the peoples of the south and of the north.
   - The museum's own words: "the first and the second war in the south"; the movement that signed the agreement of 2005 and became the government of South Sudan is named.
   - Left to those who use them: "mutiny"; "rebels"; "holy war" in the museum's voice; "Arab north and African south" as a full account.


2. **The row “Abductions and slavery in the 1980s and 1990s”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: UN reports; the reports of the committee that the government set up; academic studies.
   - Perspectives, in this order: Findings of UN bodies; Academic debate; Official position of Sudan at the time; Dinka and Baggara accounts.
   - The museum's own words: abducted, held, forced to work, returned.
   - Left to those who use them: "slave redemption" as a settled good; "tribal custom" as a full account.


3. **The row “The protests of 1964, 1985 and 2018 to 2019, each followed by a change of government; the killing at the sit-in in Khartoum on 3 June 2019; the takeover of October 2021”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Official inquiries; UN reports; counts with who counted.
   - Perspectives, in this order: Findings of UN bodies and inquiries; Academic consensus; Official position of Sudan, dated.
   - The museum's own words: protested, were shot, resigned, took power.
   - Left to those who use them: "revolution" and "coup", each under the label of who uses it; "martyr".


4. **The row “The laws of September 1983; the execution of Mahmud Muhammad Taha in 1985”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F and A.
   - The agreed core is taken from: The laws; the court records; the judgment of 1986 that annulled the sentence.
   - Perspectives, in this order: Sunni sources first; Academic consensus; Finding of the court; the account of his followers.
   - The museum's own words: tried, hanged, annulled.
   - Left to those who use them: "apostate" and "martyr", each under the label of who uses it.

- **Sources, by whose account they carry:** **Core:** the Addis Ababa agreement of 1972; the agreements signed at Machakos and Naivasha from 2002 to 2005, as the open collection of peace agreements at `www.peaceagreements.org` prints them; the review of Operation Lifeline Sudan of 1996; the reports of the government's committee on abductions, as open studies print them; the communiqués of the African Union's Peace and Security Council of June 2019 and October 2021; the criminal act of 1983; the record of the trial of 1985 and the judgment of 1986. **Scholars:** the open studies that `books-by-order.md` lists. **States:** published statements, each with its date. **Communities:** Dinka, Nuer, Shilluk, Nuba and Baggara writers and societies; for Taha the pages of the Republican Brothers, who published the books and the last words. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | a writer or a society of the people that the label names | yes |
   | the books and pages of the Republican Brothers | yes, for them |
   | a named speaker of the people in a scholar's book | yes; the scholar is named |
   | a report of the UN, of a government or of an armed movement | no |

- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/wars-in-the-south-abductions-protests-and-the-laws-of-1983.json` with the step `{ "name": "wars-in-the-south-abductions-protests-and-the-laws-of-1983", "run": "selected", "stage": "library", "list": "wars-in-the-south-abductions-protests-and-the-laws-of-1983" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself.

## Steps

1. Branch `wo/D-50c-wars-in-the-south-abductions-protests-and-the-laws-of-1983` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-first-war-in-the-south`, “The first war in the south, 1955 to 1972” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of South Sudan`; `Official position of Sudan`; `Azande's own account`; `Dinka's own account`; `Ja'alin's own account`; `Nuer's own account`; `Shilluk's own account` | `area/south` |
   | `event/the-second-war-in-the-south`, “The second war in the south, 1983 to 2005” | A, `modern` | `Finding of the UN Security Council`; `Academic consensus` or `Academic debate`; `Official position of South Sudan`; `Official position of Sudan`; `Baggara's own account`; `Dinka's own account`; `Nuba's own account`; `Nuer's own account`; `Shilluk's own account` | `area/south` |
   | `event/the-famines-of-1988-and-1998`, “The famines of 1988 and 1998” | A, `modern` | `Finding of the UN Children's Fund`; `Academic consensus` or `Academic debate`; `Official position of South Sudan`; `Official position of Sudan`; `Baggara's own account`; `Dinka's own account` | `area/south` |
   | `topic/the-abductions-of-the-1980s-and-1990s`, “The abductions of the 1980s and 1990s” | A, `modern` | `Finding of the UN Children's Fund`; `Academic debate`; `Official position of Sudan`; `Baggara's own account`; `Dinka's own account` | `area/west` |
   | `event/the-protests-of-1964-and-1985`, “The protests of 1964 and 1985” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Sudan` | `area/between-the-niles` |
   | `event/the-protests-of-2018-and-2019`, “The protests of 2018 and 2019, and the killing at the sit-in on 3 June 2019” | A, `modern` | `Finding of the African Union`; `Finding of the UN human rights office`; `Academic consensus` or `Academic debate`; `Official position of Sudan` | `area/between-the-niles` |
   | `event/the-takeover-of-october-2021`, “The takeover of October 2021” | A, `modern` | the same labels, in the same order | `area/between-the-niles` |
   | `event/the-laws-of-1983-and-the-trial-of-mahmud-muhammad-taha`, “The laws of September 1983 and the trial of Mahmud Muhammad Taha” | F | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `Finding of the Supreme Court of Sudan`; `Republican Brothers' own account` | `area/between-the-niles` |
   | `person/mahmud-muhammad-taha`, “Mahmud Muhammad Taha” | F | the same labels, in the same order | `area/between-the-niles` |

3. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `event/the-first-war-in-the-south` | `war` | `wars-in-the-south` | “The first war in the south”: “A war between the government in Khartoum and armed men of the south, from 1955 to the agreement of Addis Ababa in 1972.” | `start` 1955, `end` 1972; edge `in_area` to `area/south`; `tie`: “The war was fought in the southern provinces.” |
   | `event/the-second-war-in-the-south` | `war` | `wars-in-the-south` | “The second war in the south”: “A war between the government in Khartoum and the movement that signed the agreement of 2005.” | `start` 1983, `end` 2005; edge `in_area` to `area/south`; `tie`: “The war was fought in the south, the Nuba Mountains and Blue Nile.” |
   | `event/the-famines-of-1988-and-1998` | `famine` | `wars-in-the-south` | “The famines of 1988 and 1998”: “Two years of hunger in the Bahr el Ghazal, in the second war in the south.” | `start` 1988, `end` 1998; edge `in_area` to `area/south`; `tie`: “People starved in the Bahr el Ghazal.” |
   | `topic/the-abductions-of-the-1980s-and-1990s` | `history` | `abductions` | “The abductions of the 1980s and 1990s”: “How people, most of them Dinka, were abducted and held, and how some of them returned.” | `start` 1983, `end` 2002; `tie`: “People were taken from the Bahr el Ghazal to Darfur and Kordofan.”; edge to a place that the source names |
   | `event/the-protests-of-1964-and-1985` | `protest` | `protests-and-changes-of-government` | “The protests of 1964 and 1985”: “Two times of protest in Khartoum, after each of which a government of officers ended.” | `start` 1964, `end` 1985; edge `occurred_at` to `place/khartoum` |
   | `event/the-protests-of-2018-and-2019` | `protest` | `protests-and-changes-of-government` | “The protests of 2018 and 2019”: “Protests from December 2018, the end of the government of Omar al-Bashir in April 2019, and the killing at the sit-in in Khartoum on 3 June 2019.” | `start` 2018, `end` 2019; edge `occurred_at` to `place/khartoum` |
   | `event/the-takeover-of-october-2021` | `event` | `protests-and-changes-of-government` | “The takeover of October 2021”: “The army took power in Khartoum on 25 October 2021.” | `start` 2021; edge `occurred_at` to `place/khartoum` |
   | `event/the-laws-of-1983-and-the-trial-of-mahmud-muhammad-taha` | `trial` | `laws-of-1983` | “The laws of September 1983 and the trial of Mahmud Muhammad Taha”: “New criminal laws, the trial and the death of Mahmud Muhammad Taha on 18 January 1985, and the judgment of 1986 that annulled the sentence.” | `start` 1983, `end` 1986; edge `occurred_at` to `place/khartoum-north` |
   | `person/mahmud-muhammad-taha` | `person` | `laws-of-1983` | “Mahmud Muhammad Taha”: “An engineer and religious teacher, who led the Republican Brothers and was hanged in Khartoum North on 18 January 1985.” | D-04 made it, with the id that `docs/work-orders/names.md` gives; edge `died_in` to `place/khartoum-north`. The page tells the life and the books; the laws and the trial are one dated paragraph with the link to the page above |

   `left_to_others`, one list for each frame:
   - `wars-in-the-south`: `mutiny`, `rebels`, `holy war`, `Arab north and African south`
   - `abductions`: `slave redemption`, `tribal custom`
   - `protests-and-changes-of-government`: `revolution`, `coup`, `martyr`
   - `laws-of-1983`: `apostate`, `martyr`

   **The frame on the record.** A record by hand carries `x.frame` itself. These records come from an importer, which writes no frame, so each gets its row in `ingest/frames.json`: `"person/mahmud-muhammad-taha": "laws-of-1983"`. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

4. **The papers of the United Nations and UNESCO for this order.** “The papers of the United Nations and UNESCO” of this folder's README says how one is asked for and what stands on the page without it. No page of this order waits for one.

   | Paper | It carries | Without it the page |
   |---|---|---|
   | Resolutions of the Security Council on the second war: 1547 (2004), 1574 (2004) and 1590 (2005) | the finding of the Council; the mission that watched the agreement | tells the agreement of 2005 from its own text, leaves the label `Finding of the UN Security Council` out, and names the gap |
   | Reports of the special rapporteurs on Sudan to the Commission on Human Rights: E/CN.4/1994/48, and those of the years to 2002 | abductions, by place and year, with who was asked; acts of all sides | tells the abductions from the committee of the government, from the open study of the Rift Valley Institute and its list of names, and from Dinka writers; it says that the rapporteurs reported, with the years, only when an open study says so |
   | The papers of the UN Children's Fund on Operation Lifeline Sudan, and on the return of abducted people | food by place and month; the number of people who returned | takes the numbers from the review of 1996 and from open studies, each with who counted; else the label `Finding of the UN Children's Fund` is left out and the gap is named |
   | The reports of the UN human rights office on Sudan for 2019 and for 2021 to 2022 | the count of the dead of 3 June 2019 and after 25 October 2021 | reads them at `www.ohchr.org`, whose `robots.txt` was open on 26 December 2026; if a report is only a link to the closed site, the counts are those of the doctors' committee, with that name, and of the government, side by side |

5. For every account of a row that has no source of its holder, do what “A framed page”, step 4, says: one gap may stand under its label with its one sentence, and a page with two gaps waits. Ask `ground-work` once for the sources that are missing. The other pages of the order are merged without a page that waits.
6. Two fresh readers for each page, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- The communities stand A to Z by the name of the people; the people of the north and of the south stand in one list. An account that a people has not published is a gap, by “A framed page”, step 4.
- The label of the court and that of Taha's followers are new in section 1 of the frames: the row names both holders. Add them to `labels`, and say so in the pull request.
- An armed group from another country that fought in the south stands as “an armed group”, with what was done, where, when and to whom.
- People who were abducted are told by name only when they themselves published it as adults. Children are never named.
- The page of the abductions has looked in every source that it cites for people who speak for themselves, before it says that none does.
- The government of 1985 and those who sat in the court are named when the record names them: the person who gave an order is told.
- A count that an aid group made to raise money stands with that.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a report names persons as suspects whom no court has judged: they are not named, and you ask.
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='event/the-first-war-in-the-south event/the-second-war-in-the-south event/the-famines-of-1988-and-1998 topic/the-abductions-of-the-1980s-and-1990s event/the-protests-of-1964-and-1985 event/the-protests-of-2018-and-2019 event/the-takeover-of-october-2021 event/the-laws-of-1983-and-the-trial-of-mahmud-muhammad-taha person/mahmud-muhammad-taha'.split();print(sum(x in d for x in want))"` | 9: 9 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-first-war-in-the-south.md content/en/event/the-second-war-in-the-south.md content/en/event/the-famines-of-1988-and-1998.md content/en/topic/the-abductions-of-the-1980s-and-1990s.md content/en/event/the-protests-of-1964-and-1985.md content/en/event/the-protests-of-2018-and-2019.md content/en/event/the-takeover-of-october-2021.md content/en/event/the-laws-of-1983-and-the-trial-of-mahmud-muhammad-taha.md content/en/person/mahmud-muhammad-taha.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-50c-five.md 45` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a scholar on the causes of the famine of 1988 is told to the end of the argument: the raids and the politics of relief, and not only the drought. |
| `for p in event/the-first-war-in-the-south event/the-second-war-in-the-south event/the-famines-of-1988-and-1998 topic/the-abductions-of-the-1980s-and-1990s event/the-protests-of-1964-and-1985 event/the-protests-of-2018-and-2019 event/the-takeover-of-october-2021 event/the-laws-of-1983-and-the-trial-of-mahmud-muhammad-taha person/mahmud-muhammad-taha; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
