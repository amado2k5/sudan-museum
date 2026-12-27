# D-19b · Ring 12: The Mahdist state

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-50a |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one text of 300 to 600 words, and estimated 10 to 20 accounts, from 14 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: two readers, for the whole text of the ring, before it is public |

## Goal

The page “The Mahdist state” at `/ring/mahdist-state/` opens with a text in the neutral words of the frames: who ruled, from where, and what changed on the land. For what is contested it leads to the framed pages. Its best-known people, places and works that stand under no frame have their accounts. It runs from 1885 to 1899.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4 and 6.

## Inputs

- **The rows of the frames that bind the text of this ring:**

1. **The row “The Mahdi and the Mahdist state, 1881 to 1898”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F and A.
   - The agreed core is taken from: Mahdist documents; Egyptian and British records; counts for Omdurman in 1898 with who counted.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; the account of the Ansar; Official positions of Egypt and the United Kingdom at the time.
   - The museum's own words: "Muhammad Ahmad, who declared himself the Mahdi in 1881"; "the Mahdist state"; killed, starved, besieged; the opening of his tomb in 1898 is told in words.
   - Left to those who use them: "the false prophet"; "dervishes"; "fanatics"; "reconquest"; "liberation".

- The record `period/mahdist-state` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Neufeld, A Prisoner of the Khaleefa, 1899; Slatin, Fire and Sword in the Sudan, 1896, with the note that Wingate edited it; Babikr Bedri's memoirs, read and cited only; the articles that the notes of D-01 name. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/mahdist-state.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-19b-mahdist-state` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** 300 to 600 words with at least 5 citations from at least 3 sources, into `content/en/period/mahdist-state.md`, by “A ring”, step 5. Its topics, each told only as far as an opened source says it: the declaration of 1881 in the row's words; the taking of el-Obeid and of Khartoum, each with its day; the seat at Omdurman; how the state was ruled: the Khalifa, the treasury, the courts and the coins; the people who were moved to Omdurman; the famine of 1889, with who counted; the wars at its borders with Ethiopia and Egypt; the campaign of 1896 to 1898 and the count at Omdurman, with who counted; the agreement of January 1899.
   What is contested gets one dated line, and the link to its framed page: `/state/mahdist-state/` and `/person/muhammad-ahmad/` of D-50a.
3. **Names that must have a page:** “Muhammad Ahmad”, “Abdallahi ibn Muhammad”, “Omdurman”, “Osman Digna”, “Aba Island”, “Babikr Bedri”, “Mahdist State” Q3125368, “Battle of Shaykan”, “Battle of Abu Klea”, “Battle of Gallabat”, “Battle of Atbara”, “Battle of Toski”, “Battle of Ferkeh”, “Battle of Umm Diwaykarat”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **Two readers read the text of the ring** before the pull request is merged: “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, two agents with no part in the text. Each opens its sources, holds it against the rows of “Inputs”, and answers the five questions into `docs/work-orders/proof/D-19b-readers.md`. Repair, and let both read again until their answers are the same. A ring stands under no frame, so it gets no line in `content/reviews/pages.json`: the check `second-reader` refuses a line for such a page.
6. Build. Look at `/ring/mahdist-state/` and at the ring in each of the five directions, `/ring/mahdist-state/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- The words of the frames are the museum's words. No synonym is chosen for them.
- The text says who ruled, from where, and what changed on the land. It gives no verdict, no motive and no cause that a source of one side alone gives, and none of the words that the rows leave to others.
- The account of `person` Muhammad Ahmad stands under a frame and belongs to D-50a. The battles are accounts of dates, places and counts, each count with who counted.
- A book that the intelligence officer of one side edited is cited as that.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two counts of the dead of one battle differ by more than a half: both stand, with their counters.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 300-600 content/en/period/mahdist-state.md` | 300 to 600; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 5/3 content/en/period/mahdist-state.md` | 5 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-19b-readers.md 10` | 0 open: the five questions of the engine's `docs/engineering/08-editorial-method.md`, section 9, for each of the two readers; question, reader, the sentence or the source that was looked at, and last the answer. Both give the same answers |
| `python3 -I docs/work-orders/proof.py accounts D-19b`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-19b`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/mahdist-state/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
