# D-13 · Ring 4: Under the kings of Egypt

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 15 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Under the kings of Egypt” at `/ring/under-the-kings-of-egypt/` tells this ring in the museum's voice, with its sources, and its best-known people, places, things and events have their accounts. It runs from 1,500 BCE to 1,070 BCE.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/under-the-kings-of-egypt` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Breasted, Ancient Records of Egypt, volumes 2 and 3, 1906; Breasted, The Monuments of Sudanese Nubia, 1908; the holders' records of D-05. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/under-the-kings-of-egypt.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-13-under-the-kings-of-egypt` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** as “A ring”, step 2, says. Its topics, each told only as far as an opened source says it: the campaigns of the kings of Egypt; the officer called King's Son of Kush; the temples of Soleb, Sedeinga and Jebel Barkal; gold; Nubians in the service of Egypt and Egyptians who lived in Nubia; how the rule ended.
3. **Names that must have a page:** “Viceroy of Kush” Q888768, “Soleb”, “Sedeinga”, “Amara, Nubia”, “Jebel Barkal” Q499019, “Kawa, Sudan”, “Tombos (Nubia)”, “Doukki Gel”, “Tabo (Nubia)”, “Thutmose I”, “Hatshepsut”, “Amenhotep III”, “Ramesses II”, “Merymose”, “Usersatet”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/under-the-kings-of-egypt/` and at the ring in each of the five directions, `/ring/under-the-kings-of-egypt/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- The word “vile”, which the Egyptian scribes set before Kush, stands only in a quotation of at most 25 words, with its inscription.
- A king of Egypt has a short page here on what he did in this land. The home of his record is the museum of Egypt.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an inscription is cited by two numbers in two editions.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/under-the-kings-of-egypt.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/under-the-kings-of-egypt.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-13`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-13`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/under-the-kings-of-egypt/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
