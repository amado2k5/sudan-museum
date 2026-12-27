# D-12 · Ring 3: Kerma and its neighbours

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 13 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Kerma and its neighbours” at `/ring/kerma/` tells this ring in the museum's voice, with its sources, and its best-known people, places, things and events have their accounts. It runs from 2,500 BCE to 1,500 BCE.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/kerma` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Reisner, Excavations at Kerma, 1923, two volumes; Breasted, Ancient Records of Egypt, volume 1, 1906, for the inscriptions of the Egyptian officials; the page of the Kerma Museum; “Sudan & Nubia”. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/kerma.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-12-kerma` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** as “A ring”, step 2, says. Its topics, each told only as far as an opened source says it: the town and its great mud-brick building; the burial mounds of the kings; the fine black-topped pots; the Egyptian forts at the Second Cataract and who built them; the C-Group and the Medjay; what the Egyptians wrote about Kush, told as the words of one side.
3. **Names that must have a page:** “Kerma culture” Q1739282, “Kerma” Q1107569, “Western Deffufa”, “C-Group culture”, “Medjay” Q1423613, “Buhen” Q1002656, “Semna (Nubia)” Q1485667, “Mirgissa”, “Uronarti” Q496002, “Askut”, “Shalfak”, “Gash Group”, “Jebel Moya”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/kerma/` and at the ring in each of the five directions, `/ring/kerma/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- People were killed and buried with the kings of Kerma. The page says so plainly, with the count and who counted, and shows no remains.
- Reisner took the kings' mounds for those of Egyptian governors. The page tells this to its end: his reasons, and why later scholars gave it up (test 1 of “A framed page”).
- The finds of Kerma and where they are belong to D-55: here one sentence and the link once that page is read.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives a king of Kerma a name that only one reading supports: it stands with its reader.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/kerma.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/kerma.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-12`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-12`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/kerma/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
