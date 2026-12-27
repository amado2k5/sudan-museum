# D-54b · The coming of Islam to Nubia; the first Funj king; the saints of the Nile

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `ingest/order.json`, `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Claude Opus 5.6 writes; Claude Opus 5.6, reader A, and Claude Sonnet 5.6, reader B, read |
| Size | 3 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from sections 2, 5 and 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A visitor reads how Islam came to the Nile valley as the chronicle, the holy families and the scholars each tell it, and sees how far each stands from the events.

## Read

- “A framed page”, “The readings of a tension card”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The coming of Islam; the treaty called the baqt; the first Funj king's conversion; the saints of the Nile”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F and E.
   - The agreed core is taken from: the texts of each tradition, each with its date and distance from the events.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; As each other tradition tells it.
   - The museum's own words: "is told", "the chronicle says", "the treaty is known from writers of <century>".
   - Left to those who use them: "myth", "really", "proved"; "Arabisation" as a settled process.

- **Sources, by whose account they carry:** **Core and tradition:** the Funj Chronicle in MacMichael 1922, said to be MacMichael's translation; the book of the saints of the Nile, the Ṭabaqāt of Wad Ḍayf Allāh, in an old free edition or in the parts that MacMichael translates; Bruce 1790 for what was told at Sennar in 1772; the inscription of 1317 in the hall of Dongola; Burckhardt 1819. **Sunni sources:** al-Maqrizi and Ibn Khaldun in free editions, by volume and page. **Scholars:** the studies of the table “Each account has its document”, and what `books-by-order.md` adds. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Whose own voice is it?** By “A framed page”, step 3:

   | Source | The community's own account |
   |---|---|
   | the Funj Chronicle and the book of the saints, by writers of the Nile valley | yes, for the Funj and the Sufi tradition; whoever printed or translated them is named |
   | MacMichael's and other officers' own words; Burckhardt | no |

- **Each account has its document, and is needed or wished** (“A framed page”, step 4). **In hand** is only what can be opened today: “opened on …”, after the `robots.txt` of its host, or “in the museum”. “Not opened yet”, “asked for” and “missing” are not in hand: author and title come from catalogues and from knowledge, the title page holds, and a text that says nothing on the subject counts as none. The points are those of “What the accounts are asked from the ground work” in this folder's README. **Your documents come from this table first, and then from `docs/work-orders/accounts-found.md` of D-09a.** When both have one for the same account, the open one that speaks most directly on the subject stands first, and both may be cited.

   | Page | Label | Needed or wished | Document | Where |
   |---|---|---|---|---|
   | `event/the-coming-of-islam-to-nubia` | `As Sunni tradition tells it` | needed | al-Maqrīzī on Nubia, in the appendix of Burckhardt 1819 | in the museum: `source/burckhardt-nubia-1819` |
   | `event/the-coming-of-islam-to-nubia` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Yusuf Fadl Hasan, “The Arabs and the Sudan”, Edinburgh University Press, 1967 | missing; the book is asked for, point 47 |
   | `event/the-coming-of-islam-to-nubia` | `As Sufi tradition tells it` | wished | The Ṭabaqāt of Wad Ḍayf Allāh, in the parts that MacMichael translates, “A History of the Arabs in the Sudan”, 1922, volume 2 | not opened yet: a free scan, by D-08 |
   | `event/the-conversion-of-the-first-funj-king` | `As Sunni tradition tells it` | wished | – | missing: none known |
   | `event/the-conversion-of-the-first-funj-king` | `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Jay Spaulding, “The Heroic Age in Sinnār”, Michigan State University, 1985 | missing; the book is asked for, point 48 |
   | `event/the-conversion-of-the-first-funj-king` | `As Funj tradition tells it` | needed | The Funj Chronicle, in MacMichael 1922, volume 2 | not opened yet: a free scan, by D-08 |
   | `topic/the-saints-of-the-nile` | `As Sunni tradition tells it` | wished | – | missing: none known |
   | `topic/the-saints-of-the-nile` | `Academic consensus` or `Academic debate` | needed | an open study, still to be found (D-09a). Also, when it can be read: Neil McHugh, “Holymen of the Blue Nile”, Northwestern University Press, 1994 | missing; the book is asked for, point 49 |
   | `topic/the-saints-of-the-nile` | `As Sufi tradition tells it` | needed | The Ṭabaqāt of Wad Ḍayf Allāh, in the parts that MacMichael translates, “A History of the Arabs in the Sudan”, 1922, volume 2 | not opened yet: a free scan, by D-08 |

- **What is not in hand today,** by `proof.py sources`: 8 of 9 accounts, 5 needed and 3 wished. **Would wait today:** `event/the-coming-of-islam-to-nubia`, `event/the-conversion-of-the-first-funj-king`, `topic/the-saints-of-the-nile`. This is a warning and no decision: D-09a and step 1 look first.
- **Example, for the form and not for the lengths:** `content/en/event/baqt-and-church-of-old-dongola.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/what-the-baqt-was.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards in `content/tensions/`; `content/reviews/pages.json`; `site/addresses.lock`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `schema/sources.json` and what follows from it (“A new source”). A page without a record gets it by “Records by hand”, in `ingest/selected/the-coming-of-islam-the-funj-and-the-saints-of-the-nile.json` with the step `{ "name": "the-coming-of-islam-the-funj-and-the-saints-of-the-nile", "run": "selected", "stage": "library", "list": "the-coming-of-islam-the-funj-and-the-saints-of-the-nile" }` at the end of `ingest/order.json`; `ingest/frames.json` for a record that an importer made; a record by hand carries `x.frame` itself. If the pages have a new family: `site/promises.json`, one line.

## Steps

1. Branch `wo/D-54b-the-coming-of-islam-the-funj-and-the-saints-of-the-nile` from `main`. **Look first, before a word is written,** for each needed account that is not in hand by the table “Each account has its document”: first in `docs/work-orders/accounts-found.md`, where D-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that D-09a did not name. Open each document that is named, and note whose account it can carry and the last page that was read. Write where you looked into `docs/work-orders/proof/D-54b-looked.md`: account, where, day, and last what was found. Only then does a page wait.
2. **Write these pages,** each as “A framed page” says. The labels of the table are those that the row allows, in its order. Into the frame of a page go only the labels whose account has a document in the end, and the one stated gap.

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-coming-of-islam-to-nubia`, “The coming of Islam to Nubia” | F | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `As Sufi tradition tells it` | `area/north` |
   | `event/the-conversion-of-the-first-funj-king`, “The conversion of the first Funj king” | F | `As Sunni tradition tells it`; `Academic debate`; `As Funj tradition tells it` | `area/between-the-niles` |
   | `topic/the-saints-of-the-nile`, “The saints of the Nile” | F | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `As Sufi tradition tells it` | `area/between-the-niles` |

3. **Write this card** in `content/tensions/`, with `by`, `written`, `question`, `agreed`, `open` and `readings`, and name it in the key `x.tensions` of the record on which it stands: the theme prints a card only on a framed page.

   | Card | Readings, in the order of the accounts on its page | Stands on |
   |---|---|---|
   | `how-the-funj-became-muslim.json`, “How the Funj became Muslim” | `Academic debate`; the Funj Chronicle under `As Funj tradition tells it` | `event/the-conversion-of-the-first-funj-king` |

4. **The record of each page.** A record without `tie`, a ring, a direction or an edge to a place gets no page, and no check says so. Where D-02 or D-04 made the record, its id and its data stay, and it gets what it lacks of this table; an item that D-04 filed under another id gets the id of this table by a row in `keep` of `ingest/wikidata.json`. Where no record is there, write it by hand as the table has it. `x.s.tie` names the source of the `tie`; if the source says a `desc` or a `tie` otherwise, write what the source says.

   | Record | `kind` | `frame` | `label` and `desc` | What binds it: `tie`, to be read in a source, and edges |
   |---|---|---|---|---|
   | `event/the-coming-of-islam-to-nubia` | `event` | `coming-of-the-faiths` | “The coming of Islam to Nubia”: “How the people of the Nile valley became Muslim, from the siege of Dongola in 652 to the Funj.” | `start` 652; edge `occurred_at` to `place/old-dongola`; `tie`: “The throne hall of Dongola became a mosque in 1317.” |
   | `event/the-conversion-of-the-first-funj-king` | `event` | `coming-of-the-faiths` | “The conversion of the first Funj king”: “What the chronicle and the scholars tell of Amara Dunqas and Islam.” | `start` 1504; edge `occurred_at` to `place/sennar`; `tie`: “Amara Dunqas ruled at Sennar.” |
   | `topic/the-saints-of-the-nile` | `religion` | `coming-of-the-faiths` | “The saints of the Nile”: “Teachers and holy men of the Funj time, whose lives a book of the eighteenth century tells.” | edges `related_to` to the places of the graves that a source names; `tie`: “The book of the saints tells of teachers along the Nile.” |

   `left_to_others`, one list for each frame:
   - `coming-of-the-faiths`: `myth`, `really`, `proved`, `arabisation`. It is the list of the slice and stays as it is.

   **The frame on the record,** only for a page that goes in. A record by hand then carries `x.frame` itself. If another record of the table came with an import, it gets its row in the same way. “A framed page”, step 11, says what the gate does with it.

5. **When the look of step 1 leaves an account without a document,** “A framed page”, step 4, decides: a needed account is the one stated gap of its page, whose sentence begins exactly “The museum has found no published text of”; a second needed account without a document lets the page wait (“A page that waits”); a wished one leaves its label out, and the closing part names it. A page keeps two accounts with a source, always. Send what is missing to `ground-work` once, by its points. The other pages of the order are merged without a page that waits.
6. **What the museum promises.** With the first page of this family in `dist/`, `site/promises.json` gets the line `"topic": "/topic/"` in `families`; if another order has written it, it stays as it is (“Files that several orders write”).
7. Two fresh readers for each page and each card, “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No synonym is chosen for the words of a row.
- A wonder is told as the book tells it: “the book of the saints says”. The museum neither confirms nor doubts it.
- “Arabisation” as a settled process stands in no sentence of the museum.
- The baqt has its own page: one sentence and the link.
- No Sufi order is ranked, and no picture shows a prophet or a Companion.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the book of the saints can be read only in an edition of 1931 or later: read and cite, at most 40 words, and ask when a page would need more.
- two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `python3 -I -c "import json;d={r['id'] for r in json.load(open('content/reviews/pages.json'))['reviewed']};want='event/the-coming-of-islam-to-nubia event/the-conversion-of-the-first-funj-king topic/the-saints-of-the-nile tension/how-the-funj-became-muslim'.split();print(sum(x in d for x in want))"` | 4: 3 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-coming-of-islam-to-nubia.md content/en/event/the-conversion-of-the-first-funj-king.md content/en/topic/the-saints-of-the-nile.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; a warning “longer than 1.5” stops nobody: the page says why an account is short |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-54b-looked.md` | 0 open: one row for each needed account that the table does not show as opened: account, where, day, what was found |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-54b-five.md 5 content/en/event/the-coming-of-islam-to-nubia.md content/en/event/the-conversion-of-the-first-funj-king.md content/en/topic/the-saints-of-the-nile.md` | 0 open: 5 rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: the scholar who holds that the Funj king became Muslim for the sake of trade is told with the reasons that the scholar gives, main reason first, and with the answer to them. |
| `for p in event/the-coming-of-islam-to-nubia event/the-conversion-of-the-first-funj-king topic/the-saints-of-the-nile; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands: run this after the lines |
| `npm run build`, then `node .engine/tools/deploy/smoke.mjs --files-only` | passes: each page family and each file that `site/promises.json` names is in the build |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing, needed and wished apart, and where each was looked for; the answers of both readers; the last page read of each source that ends in a judgment or a count.
