# D-20 · The direction: Toward the north

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other directions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 35 to 50 accounts of places, from 27 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Toward the north” at `/toward/north/` tells this land with its water, towns, languages and rings, from its own chief place and not from Khartoum. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A direction”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.4, 2.6, 2.11 and 4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/north` in `data/area/schema-00.jsonl`, with its chief place from `schema/areas.json`; the places, monuments, routes and groups whose direction it is.
- **Sources, in the order in which they are opened:** Burckhardt, `source/burckhardt-nubia-1819`; Gleichen, The Anglo-Egyptian Sudan, 1905; Hoskins 1835; the articles on the towns. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/place/old-dongola.md`; the record `area/north`, which the slice made without a text.
- **Files that this order writes:** `content/en/area/north.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-20-north` from `main`. List the records of the direction by class, ring and importance.
2. **The text of the direction,** as “A direction”, step 1, says. Its topics, each told only as far as an opened source says it: the river between the cataracts; date palms and narrow fields; the desert on both sides; the Nubian languages; Old Dongola, Napata and the forts; the lake that covers Wadi Halfa, in one line with the link to D-50b; the railway.
3. **The languages and the peoples,** each with a cited count and its year where there is one: Nobiin, the language of Dongola (“Dongolawi language”), Sudanese Arabic. Peoples from A to Z: “Nubians” Q15140604, “Mahas”, “Danagla”, “Shaigiya tribe”, “Ja'alin tribe”.
4. **Towns and water that must have a page:** “Wadi Halfa”, “Dongola” Q821321, “Karima, Sudan”, “Merowe, Sudan”, “Abu Hamad”, “Atbara”, “Berber, Sudan”, “Shendi”, “Ad-Damir”, “Al Dabbah, Sudan”, “Nile” Q3392, “Cataracts of the Nile” Q649907, “Bayuda Desert”, “Nubian Desert”, “Lake Nubia”.
5. **Sites that must have a page:** “Old Dongola” Q433112, “Napata” Q743282, “Jebel Barkal” Q499019, “Nuri”, “El-Kurru” Q2119834, “Kerma” Q1107569, “Soleb”, “Kawa, Sudan”, “Sai (island)”, “Tombos (Nubia)”, “Buhen” Q1002656, “Semna (Nubia)” Q1485667. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its ring.
7. **The rings of the direction** at `/ring/<ring>/north/`: open all fourteen, and compare ten records with their sources for the right direction and ring. A wrong one is repaired as “A repair of a record” says.
8. Build, and look at `/toward/north/`: “Begin at” leads to the chief place, and “Round” leads to the east. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells a subject of the frames. One dated line, and the link once the framed page is read.
- The five directions are equals. None is a centre, an edge, a frontier or “remote”.
- Egyptian Nubia is told where a ring reaches there; the page says that it lies in Egypt today.
- The Hala'ib Triangle is of the east. Wadi Halfa and the lake are here.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a place under the lake has only an old position: it keeps it, with the words “under the lake since” and the source of the year.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/north.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/north.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts D-20`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-20`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/toward/north/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose direction or ring was repaired, as a number by importer.
