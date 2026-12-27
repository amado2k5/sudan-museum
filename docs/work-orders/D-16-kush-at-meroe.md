# D-16 · Ring 7: Kush at Meroe

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 30 to 45 accounts, from 29 names; the richest ring before the Christian kingdoms. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Kush at Meroe” at `/ring/kush-at-meroe/` tells this ring in the museum's voice, with its sources, and its best-known people, places, things and events have their accounts. It runs from 270 BCE to 350.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/kush-at-meroe` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Griffith, Meroitic Inscriptions, parts 1 and 2, 1911 and 1912; Crowfoot, The Island of Meroe, 1911; Garstang, Meroe, the City of the Ethiopians, 1911, read and cited; Strabo, Geography, book 17, and Pliny, Natural History, book 6, in free translations; Cailliaud, Voyage à Méroé, 1826; Budge, The Egyptian Sudan, 1907. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/kush-at-meroe.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-16-kush-at-meroe` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** as “A ring”, step 2, says. Its topics, each told only as far as an opened source says it: the city, its pyramids and its iron; the kings and the queens who bore the title Kandake; the lion god Apedemak and the temples of Naqa and Musawwarat es-Sufra; the Meroitic letters; the war with Rome as Strabo tells it, and that Strabo tells one side; the head of Augustus found at Meroe; how and when the kingdom ended, as scholars differ.
3. **Names that must have a page:** “Meroë” Q5780, “Pyramids of Meroë”, “Nubian pyramids” Q511686, “Musawwarat es-Sufra”, “Naqa”, “Wad ban Naqa”, “Hamadab”, “Apedemak”, “Sebiumeker”, “Amesemi”, “Arakamani”, “Arqamani”, “Amanislo”, “Arnekhamani”, “Adikhalamani”, “Tanyidamani”, “Shanakdakhete”, “Teriteqas”, “Amanirenas”, “Amanishakheto” Q275888, “Natakamani”, “Amanitore”, “Amanikhabale”, “Amanitenmemide”, “Amanikhatashan”, “Teqorideamani”, “Kandake”, “Meroë Head”, “Meroitic script”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/kush-at-meroe/` and at the ring in each of the five directions, `/ring/kush-at-meroe/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- The gold of Amanishakheto, and what Giuseppe Ferlini did to the pyramid, belong to D-55. Here one dated line, and the link once that page is read.
- “Meroitic can be read aloud but is not yet understood.” stands where the writing is told.
- A queen is told by her own monuments first, and by Strabo second. That Amanirenas is the one-eyed Kandake of Strabo is a reading: name who holds it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a king is known only from a reading that a later edition withdrew.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/kush-at-meroe.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/kush-at-meroe.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-16`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-16`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/kush-at-meroe/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
