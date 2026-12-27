# D-18 · Ring 9: The Christian kingdoms: Nobadia, Makuria, Alwa

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | the text of the slice (counted with `proof.py words`) is widened; estimated: 20 to 35 accounts, from 15 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The Christian kingdoms: Nobadia, Makuria, Alwa” at `/ring/christian-kingdoms/` tells this ring in the museum's voice, with its sources, and its best-known people, places, things and events have their accounts. It runs from 543 to 1500.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/christian-kingdoms` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the ten sources of the slice, `source/khan-arabic-documents-2024` first (read and cite); Griffith, The Nubian Texts of the Christian Period, 1913; the reports on Old Dongola that `books-by-order.md` lists by title, and no other; Ibn Hawqal and al-Maqrizi as Burckhardt 1819 gives them, said so. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/christian-kingdoms.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-18-christian-kingdoms` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** as “A ring”, step 2, says. Its topics, each told only as far as an opened source says it: the baptism of three kingdoms, in one paragraph with the link to D-54a; the union of Nobadia and Makuria; the churches and wall paintings; the Old Nubian language; the kings; the eparch who wrote letters in Arabic; Alwa and its seat Soba; how the kingdoms ended.
3. **Names that must have a page:** “Old Dongola” Q433112, “Faras” Q584387, “Faras Cathedral”, “Soba (city)”, “Alodia” Q449639, “Makuria” Q829356, “Nobatia” Q568523, “Dotawo”, “Joel of Dotawo”, “Moses Georgios of Makuria”, “David of Makuria”, “Longinus (missionary)”, “Kingdom of al-Abwab”, “Aydhab”, “First Battle of Dongola”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/christian-kingdoms/` and at the ring in each of the five directions, `/ring/christian-kingdoms/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- The slice's text of this ring is widened: its sentences stay unless a source corrects them, and `revised` is set.
- The baqt has its finished page, `event/baqt-and-church-of-old-dongola`: one dated line and the link.
- People held as slaves stand in the letters of Qasr Ibrim. Each account of a letter names them where the letter does, and says what the letter wants done with them.
- Khan 2024 is read and cited, never copied: at most 25 words.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a wall painting shows a figure that could be a prophet: the picture waits for D-06's two readers.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/christian-kingdoms.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/christian-kingdoms.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-18`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-18`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/christian-kingdoms/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
