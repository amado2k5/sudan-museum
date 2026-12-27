# D-19 · Ring 10: The sultanates: the Funj at Sennar, Darfur, Taqali

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 40 accounts, from 23 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The sultanates: the Funj at Sennar, Darfur, Taqali” at `/ring/sultanates/` tells this ring in the museum's voice, with its sources, and its best-known people, places, things and events have their accounts. It runs from 1500 to 1821.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/sultanates` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Bruce, Travels to Discover the Source of the Nile, volume 4, 1790; Burckhardt, `source/burckhardt-nubia-1819`; Browne, Travels in Africa, Egypt, and Syria, 1799; MacMichael, A History of the Arabs in the Sudan, 1922, for the Funj Chronicle in English, and that it is MacMichael's translation; Cailliaud 1826. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/sultanates.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-19-sultanates` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** as “A ring”, step 2, says. Its topics, each told only as far as an opened source says it: the Funj at Sennar and the Abdallab; the Keira sultans of Darfur; Taqali; the Shilluk kings; Suakin under the Ottomans; schools and holy families along the Nile, with the link to D-54b; the caravans, and the people who were taken along them as slaves; the Shaigiya; the Hamaj regents; the end at Sennar in 1821.
3. **Names that must have a page:** “Funj Sultanate” Q1475713, “Sennar” Q611867, “Amara Dunqas”, “Abdallabi tribe”, “Badi II”, “Badi III”, “Badi IV”, “Hamaj Regency”, “Sultanate of Darfur” Q1474791, “Sulayman Solong”, “Keira dynasty”, “Kobbei”, “Taqali” Q1111926, “Tunjur kingdom”, “Shilluk Kingdom” Q3482103, “Fazughli”, “Funj people”, “Funj Chronicle”, “Suakin” Q571215, “James Bruce”, “William George Browne”, “Mek Nimr”, “Darb El Arba'īn” Q12211544. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/sultanates/` and at the ring in each of the five directions, `/ring/sultanates/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- Darfur's sultans to 1874 and from 1898 to 1916 stand in this ring (D-01, `beside`), and Taqali's to 1884. The sentence that D-66 prints says so.
- How the Funj became Muslim is a card and a page of D-54b: here one sentence and the link.
- People held as slaves are told as people, by name where a source names them. A page that says that no source names them has looked in every source that it cites.
- Bruce and Browne judged what they saw: their measures, dates and names of places are used, and their judgments are not.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the Funj Chronicle and Bruce give different years for one king: both stand.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/sultanates.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/sultanates.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-19`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-19`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/sultanates/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
