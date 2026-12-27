# D-19a · Ring 11: Turkish and Egyptian rule

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one sentence, and estimated 12 to 25 accounts, from 15 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the sentence of the ring against its frame, by a fresh reader; the answer stands in `docs/work-orders/proof/D-19a-reader.md` |

## Goal

The page “Turkish and Egyptian rule” at `/ring/turkish-and-egyptian-rule/` lists what this ring holds, direction by direction, after one sentence in the words of the frames. Its best-known people, places and works that stand under no frame have their accounts. It runs from 1821 to 1885.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4 and 6.

## Inputs

- The record `period/turkish-and-egyptian-rule` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Lepsius, Letters from Egypt, Ethiopia, and the Peninsula of Sinai, 1853; Hoskins, Travels in Ethiopia, 1835; Schweinfurth, The Heart of Africa, 1874; Baker, Ismailïa, 1874; the articles that the notes of D-01 name. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/turkish-and-egyptian-rule.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-19a-turkish-and-egyptian-rule` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The sentence of the ring.** `docs/engineering/03-information-architecture.md`, section 2.3, gives this ring “no opening text of its own beyond one sentence in the frame's words”. Write that one sentence into `content/en/period/turkish-and-egyptian-rule.md`, dated and cited, and nothing more. Question 4 of the README asks whether that stays so: until the answer, `check:launch` will report this ring under `coverage`, and that is known. What the sentence rests on, and which framed pages the list links to once they are read: the row of the frames on the slave trade and Turkish and Egyptian rule; the link to the page of D-50a.
3. **Names that must have a page:** “Turco-Egyptian Sudan” Q2464621, “Isma'il Kamil Pasha”, “Khartoum”, “Al-Zubayr Rahma Mansur” Q291426, “Samuel Baker”, “Charles George Gordon”, “Rudolf Carl von Slatin”, “Equatoria”, “Khatmiyya”, “Kassala”, “Emin Pasha”, “Frédéric Cailliaud”, “Karl Richard Lepsius”, “Gondokoro”, “Louis Maurice Adolphe Linant de Bellefonds” Q960740. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/turkish-and-egyptian-rule/` and at the ring in each of the five directions, `/ring/turkish-and-egyptian-rule/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- The words of the frames are the museum's words. No synonym is chosen for them.
- An account of a trader or a governor says what a source counts: people taken, villages raided, taxes. It uses no title of honour and no verdict.
- No account retells the page of D-50a: one dated line, and the link once that page is read.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a person's only source is a memoir written for a publisher in the war of the 1880s and 1890s: ask before an account rests on it alone.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 12-45 content/en/period/turkish-and-egyptian-rule.md` | one sentence of 12 to 45 words |
| `python3 -I docs/work-orders/proof.py cited 1/1 content/en/period/turkish-and-egyptian-rule.md` | 1 citation or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-19a-reader.md 1` | the sentence, the row of the frames, and last the answer; 0 open |
| `python3 -I docs/work-orders/proof.py accounts D-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-19a`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/turkish-and-egyptian-rule/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
