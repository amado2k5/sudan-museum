# D-15 · Ring 6: Kush at Napata

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 40 accounts, from 27 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Kush at Napata” at `/ring/kush-at-napata/` tells this ring in the museum's voice, with its sources, and its best-known people, places, things and events have their accounts. It runs from 780 BCE to 270 BCE.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/kush-at-napata` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Breasted, Ancient Records of Egypt, volume 4, 1906, for the stela of Piye; Budge, Annals of Nubian Kings, 1912; Reisner on Nuri and el-Kurru, 1918 to 1921; Herodotus, Histories, books 2 and 3, in a free translation, by book and chapter; Griffith on Sanam, 1922 and 1923. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/kush-at-napata.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-15-kush-at-napata` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** as “A ring”, step 2, says. Its topics, each told only as far as an opened source says it: the kings buried at el-Kurru and Nuri; the holy mountain, Jebel Barkal, and Amun; the stela of Piye; the years in which kings of Kush ruled Egypt, in one paragraph with the link to D-54a; the wars with Assyria; the election of Aspelta as his stela tells it; the campaign of Psamtik II; the queens and the God's Wives of Amun.
3. **Names that must have a page:** “Alara of Kush” Q533610, “Kashta” Q546639, “Piye” Q315695, “Shabaka” Q365929, “Shebitku” Q434547, “Taharqa” Q315714, “Tantamani” Q434535, “Atlanersa”, “Senkamanisken”, “Anlamani”, “Aspelta”, “Harsiotef”, “Nastasen”, “Amaniastabarqa”, “Amenirdis I” Q270393, “Shepenupet II”, “Qalhata”, “Tabiry”, “Nuri”, “El-Kurru” Q2119834, “Napata” Q743282, “Jebel Barkal” Q499019, “Temple of Amun, Jebel Barkal”, “Temple of Mut, Jebel Barkal”, “Twenty-fifth Dynasty of Egypt” Q737648, “Stele of Piye” Q125392349, “Psamtik II”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. Build. Look at `/ring/kush-at-napata/` and at the ring in each of the five directions, `/ring/kush-at-napata/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- No “black pharaohs” in the museum's voice (row of the frames on Kush and Egypt). “Kings of Kush who ruled Egypt” are the words.
- The rule in Egypt has its framed page in D-54a. An account of a king of the Twenty-fifth Dynasty says when and where the king ruled, and does not say whose story it is.
- Two orders of Shabaka and Shebitku are proposed: both stand in both accounts, with who proposed the later one and on what evidence.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the Assyrian and the Kushite accounts of a battle name different victors: both stand, each with its inscription.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/kush-at-napata.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/kush-at-napata.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-15`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-15`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/kush-at-napata/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
