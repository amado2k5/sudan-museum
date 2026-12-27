# D-19c · Ring 13: British and Egyptian rule

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-50b |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | one text of 300 to 600 words, and estimated 15 to 25 accounts, from 20 names. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: two readers, for the whole text of the ring, before it is public |

## Goal

The page “British and Egyptian rule” at `/ring/british-and-egyptian-rule/` opens with a text in the neutral words of the frames: who ruled, from where, and what changed on the land. For what is contested it leads to the framed pages. Its best-known people, places and works that stand under no frame have their accounts. It runs from 1899 to 1956.

## Read

- “A ring”, “A text and its citations”, “How the accounts are shared out”, “Names in these orders” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.3 and 2.4.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- `docs/engineering/05-editorial-frames.md`, sections 2 to 4 and 6.

## Inputs

- **The rows of the frames that bind the text of this ring:**

1. **The row “British and Egyptian rule, 1899 to 1955; the separate rule of the south”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The agreement of 1899; ordinances; official reports.
   - Perspectives, in this order: Academic consensus; Official positions of Egypt and the United Kingdom; accounts of north and south.
   - The museum's own words: ruled, closed, separated, joined.
   - Left to those who use them: "condominium" is explained once; "protection".

- The record `period/british-and-egyptian-rule` of `schema/periods.json`; every record of this ring in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Gleichen, The Anglo-Egyptian Sudan, 1905, two volumes; the agreement of 1899 as a text; the yearly reports of the government as `books-by-order.md` lists them; the articles that the notes of D-01 name. “The books that these orders name” of this folder's README says how a book is found and cited.
- **Example:** `content/en/period/christian-kingdoms.md`, the text of ring 9 in the slice, with its `.cites.json`; for an account `content/en/monument/throne-hall-of-dongola.md`.
- **Files that this order writes:** `content/en/period/british-and-egyptian-rule.md` with its `.cites.json`; the accounts, each with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: “A repair of a record”.

## Steps

1. Branch `wo/D-19c-british-and-egyptian-rule` from `main`. List the records of the ring by class, direction and importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the ring,** 300 to 600 words with at least 5 citations from at least 3 sources, into `content/en/period/british-and-egyptian-rule.md`, by “A ring”, step 5. Its topics, each told only as far as an opened source says it: the agreement of 19 January 1899, and what “condominium” means; the governor-general at Khartoum and who appointed the office; the provinces; the railway, Port Sudan, the dam at Sennar and the canals of the Gezira, with who dug and who farmed; Darfur, which had its own sultan until 1916; schools and the college at Khartoum; the officers and soldiers of 1924; the closed districts of the south from 1922; the conference at Juba in 1947; the elections of 1953 and the day of independence.
   What is contested gets one dated line, and the link to its framed page: `/state/anglo-egyptian-sudan/` and `/topic/the-separate-rule-of-the-south/` of D-50b.
3. **Names that must have a page:** “Anglo-Egyptian Sudan” Q541455, “Gezira Scheme”, “Gordon Memorial College”, “White Flag League”, “Ali Abd al Latif” Q16123151, “Abd al-Rahman al-Mahdi”, “Ali al-Mirghani”, “Ismail al-Azhari” Q255545, “Reginald Wingate”, “Lee Stack” Q944677, “Juba Conference (1947)”, “Sennar Dam”, “Khalil Farah”, “Port Sudan”, “Ali Dinar”, “Anglo-Egyptian Darfur Expedition”, “Ngundeng Bong”, “Abdallah al-Tayyib”, “Sudan Railways”, “Sudan Defence Force”. Without a record: a state, a place, a monument, an event or a work gets a row in `docs/work-orders/QUESTIONS.md` with its title and the reason; one row may hold several. A person gets none: persons without a record are one number in the pull request.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **Two readers read the text of the ring** before the pull request is merged: “Claude Opus 5.6, reader A” and “Claude Sonnet 5.6, reader B”, two agents with no part in the text. Each opens its sources, holds it against the rows of “Inputs”, and answers the five questions into `docs/work-orders/proof/D-19c-readers.md`. Repair, and let both read again until their answers are the same. A ring stands under no frame, so it gets no line in `content/reviews/pages.json`: the check `second-reader` refuses a line for such a page.
6. Build. Look at `/ring/british-and-egyptian-rule/` and at the ring in each of the five directions, `/ring/british-and-egyptian-rule/north/` and the others: the right records, the sentence for an empty panel where there are none, **Round**, **Outward** and **Inward** lead on. Read the page aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working spans of the concept. No year of a king is given without “about” when its source has one.
- The words of the frames are the museum's words. No synonym is chosen for them.
- The text says who ruled, from where, and what changed on the land. It gives no verdict, no motive and no cause that a source of one side alone gives, and none of the words that the rows leave to others.
- Ali Dinar ruled in Darfur to 1916: the record stands in ring 10 and the campaign of 1916 here.
- What the row leaves to others (it names the words) stands in no account.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an account would have to say who was right in the dispute between London and Cairo.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 300-600 content/en/period/british-and-egyptian-rule.md` | 300 to 600; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 5/3 content/en/period/british-and-egyptian-rule.md` | 5 citations or more, 3 sources or more |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-19c-readers.md 10` | 0 open: the five questions of the engine's `docs/engineering/08-editorial-method.md`, section 9, for each of the two readers; question, reader, the sentence or the source that was looked at, and last the answer. Both give the same answers |
| `python3 -I docs/work-orders/proof.py accounts D-19c`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names D-19c`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/ring/british-and-egyptian-rule/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
