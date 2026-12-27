# D-50a · The slave trade and Turkish and Egyptian rule; the Mahdi and the Mahdist state

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-66 for the quiet dress |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 4 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The nineteenth century can be read without a verdict of the museum: who was raided, sold and taxed, who counted it, what the Mahdi declared, and how people of each side told it.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.24 and 2.30; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The slave trade of the nineteenth century; Turkish and Egyptian rule, 1820 to 1885”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Egyptian and consular records; travellers' accounts, each with its date.
   - Perspectives, in this order: Academic consensus; Official position of Egypt at the time; accounts of the peoples raided.
   - The museum's own words: raided, enslaved, sold, taxed, conscripted.
   - Left to those who use them: "pacified"; "opened"; "civilised".


2. **The row “The Mahdi and the Mahdist state, 1881 to 1898”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F and A.
   - The agreed core is taken from: Mahdist documents; Egyptian and British records; counts for Omdurman in 1898 with who counted.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; the account of the Ansar; Official positions of Egypt and the United Kingdom at the time.
   - The museum's own words: "Muhammad Ahmad, who declared himself the Mahdi in 1881"; "the Mahdist state"; killed, starved, besieged; the opening of his tomb in 1898 is told in words.
   - Left to those who use them: "the false prophet"; "dervishes"; "fanatics"; "reconquest"; "liberation".

- **Sources, by whose account they carry:** **Core of the slave trade:** the consular reports printed in the Parliamentary Papers; the treaty between Britain and Egypt of 1877; Baker 1874 and Schweinfurth 1874, each a traveller's account with its date; Burckhardt, `source/burckhardt-nubia-1819`, on the market at Shendi, before 1820. **Scholars:** the open studies that `books-by-order.md` lists. **Egypt at the time:** the decrees of the government in Cairo, in a printed edition. **The peoples raided:** songs and memories that members of these peoples printed. **Core of the Mahdist state:** the Mahdi's own proclamations in a printed edition; Slatin 1896 and Ohrwalder 1892, both edited by the intelligence officer Wingate, and the page says so; Churchill, The River War, 1899, for the count at Omdurman, with who counted. **Sunni sources:** the letters of the scholars of Khartoum and Cairo against the claim. **The Ansar:** their own editions of the prayers and proclamations. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | the proclamations of Muhammad Ahmad, and what the Ansar have printed | yes, for the Ansar |
   | a text by a Dinka, a Nuba or a Shilluk writer, or a named teller in a scholar's book | yes, for that people; the scholar is named |
   | Slatin, Ohrwalder and every traveller or officer | no |

- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/slave-trade-and-the-mahdist-state.json` with the step `{ "name": "slave-trade-and-the-mahdist-state", "run": "selected", "stage": "library", "list": "slave-trade-and-the-mahdist-state" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself.

## Steps

1. Branch `wo/D-50a-slave-trade-and-the-mahdist-state` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/the-slave-trade-of-the-nineteenth-century`, “The slave trade of the nineteenth century” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Egypt`, dated in its first sentence; the own accounts of the peoples raided: `Dinka's own account`; `Nuba's own account`; `Shilluk's own account` | `area/north` |
   | `state/turkish-and-egyptian-rule`, “Turkish and Egyptian rule, 1820 to 1885” | A, `modern` | the same labels, in the same order: both pages carry the frame `slave-trade-and-turkish-and-egyptian-rule` | `area/between-the-niles` |
   | `person/muhammad-ahmad`, “Muhammad Ahmad, who declared himself the Mahdi in 1881” | F | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `Ansar's own account`; `Official position of Egypt`; `Official position of the United Kingdom` | `area/between-the-niles` |
   | `state/mahdist-state`, “The Mahdist state” | F | the same labels, in the same order: both pages carry the frame `mahdi-and-mahdist-state` | `area/between-the-niles` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, in the order of the accounts on its page | Stands on |
   |---|---|---|
   | `was-the-mahdi-a-reformer-a-liberator-or-a-claimant.json`, “Was the Mahdi a reformer, a liberator or a claimant” | `As Sunni tradition tells it`; `Academic debate`; `Ansar's own account` | `person/muhammad-ahmad` |

4. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `topic/the-slave-trade-of-the-nineteenth-century` | `history` | `slave-trade-and-turkish-and-egyptian-rule` | “The slave trade of the nineteenth century”: “How people were raided, sold and taxed along the Nile and in the south, from 1820 to 1885.” | `start` 1820, `end` 1885; `tie`: “People were taken from the Nuba Mountains and the White Nile and sold.”; edge to `place/nuba-mountains` |
   | `state/turkish-and-egyptian-rule` | `province` | `slave-trade-and-turkish-and-egyptian-rule` | “Turkish and Egyptian rule”: “The rule of the governors of Egypt over Sudan, from 1820 to 1885, with its seat at Khartoum.” | D-04 made it, Q2464621; `tie`: “The governors ruled from Khartoum.” |
   | `person/muhammad-ahmad` | `person` | `mahdi-and-mahdist-state` | “Muhammad Ahmad”: “A religious teacher from the Nile, who declared himself the Mahdi in 1881 and died at Omdurman in 1885.” | D-04 made it; edges `lived_in` to `place/aba-island` and `died_in` to `place/omdurman` |
   | `state/mahdist-state` | `state` | `mahdi-and-mahdist-state` | “Mahdist State”: “The state that Muhammad Ahmad founded and the Khalifa Abdallahi ruled from Omdurman, to 1898.” | D-04 made it, Q3125368: the id of the registry; `tie`: “Its seat was Omdurman.” |

   `left_to_others`, one list for each frame:
   - `slave-trade-and-turkish-and-egyptian-rule`: `pacified`, `opened`, `civilised`
   - `mahdi-and-mahdist-state`: `the false prophet`, `dervishes`, `fanatics`, `reconquest`, `liberation`

   **The frame on the record.** A record by hand carries `x.frame` itself. These records come from an importer, which writes no frame, so each gets its row in `ingest/frames.json`: `"state/turkish-and-egyptian-rule": "slave-trade-and-turkish-and-egyptian-rule"`, `"person/muhammad-ahmad": "mahdi-and-mahdist-state"`, `"state/mahdist-state": "mahdi-and-mahdist-state"`. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. For every account of a row that has no source of its holder, do what “A framed page”, step 4, says: one gap may stand under its label with its one sentence, and a page with two gaps waits. Ask `ground-work` once for the sources that are missing. The other pages of the order are merged without a page that waits.
6. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- **People held as slaves are told as people:** by name where a source names them, with what they said or did, their age and their origin as far as the source goes. A page that says that no source names them has looked in every source that it cites, and the proof table names the pages that were looked through.
- The famine of 1889 and the counts of the dead stand with who counted, and with the doubts of those who doubt the count.
- The opening of the Mahdi's tomb in 1898 is told in words, with who ordered it. No picture of it, and none of the dead of Omdurman.
- Letters that a book gives only in the English of the other side are cited as that.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a memoir is the only source for an act of the Khalifa: say so in the core, and ask before it carries more than one sentence.
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='topic/the-slave-trade-of-the-nineteenth-century state/turkish-and-egyptian-rule person/muhammad-ahmad state/mahdist-state tension/was-the-mahdi-a-reformer-a-liberator-or-a-claimant'.split();print(sum(x in d for x in want))"` | 5: 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/topic/the-slave-trade-of-the-nineteenth-century.md content/en/state/turkish-and-egyptian-rule.md content/en/person/muhammad-ahmad.md content/en/state/mahdist-state.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-50a-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: a proclamation of the Mahdi that is known only through Wingate's book is given as such. |
| `for p in topic/the-slave-trade-of-the-nineteenth-century state/turkish-and-egyptian-rule person/muhammad-ahmad state/mahdist-state; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
