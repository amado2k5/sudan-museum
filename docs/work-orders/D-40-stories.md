# D-40 · Stories: the choice of the next nineteen

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-07 for the roads |
| May run beside | every other order of group B; it shares `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | 30 candidates, 19 of them chosen; the floor of `museum.json` is 20 stories, and the slice has one |
| Second reader | no: no story touches a subject of the frames |

## Goal

The next nineteen stories are chosen by count from what the museum really holds, so that every ring and every direction has its stories. In this museum a story is a small coil: its parts are turns, and it leads outward and back to the middle.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.23; `docs/engineering/01-concept.md`; `docs/engineering/02-journeys.md`, section 2.3.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” of this folder's README.

## Inputs

- The slice's story: `content/en/story/one-hall-two-uses.md`, five parts, each with `:: place`, `:: period` and `:: see`. Its home is `area/north`. It stays as it is.
- `docs/work-orders/accounts.md`, and the table of records by ring and direction of D-09.
- Files that this order writes: `docs/work-orders/stories.json`, the 30 candidates, `{"stories":[{"title","line","kind","stops":[record ids],"sources":[source ids],"taken": 1 to 19 or left out}]}`; `docs/work-orders/proof/D-40-choose.py`; `docs/work-orders/stories-for-the-founder.md`. Record class: `story`; none is written here.

## Steps

1. Branch `wo/D-40-stories` from `main`.
2. **Find 30 candidates by count,** five of each kind. For each kind list the heads, the highest count first; of two with the same count the first by the alphabet. Leave out every head and every stop that has the flag `contested`, a frame, or a subject of section 2 of the frames. A head needs five stops with a record. Take the first five heads of each kind; of a head with more than eight stops take the eight with the most sources in `src`.

   | Kind | Head | Its stops | The count that ranks it | Title |
   |---|---|---|---|---|
   | a walk | a `place` | the records of the class `monument` with `located_in` to it | those monuments | A walk through <place> |
   | a road | a `route` | its `stops` that have an `id` | those stops | Along <the road> |
   | a craft | a kind of `object` | the places and monuments of its `found_at` and `made_in` | the objects of that kind | <The kind, plural>, from place to place |
   | a life | a `person` of importance 1 or 2 who died before 1956 | the places, monuments, events, objects and works that the record is tied to | those records | <Person>: a life in places |
   | a river | a `place` of the kind `river` | the towns, sites and monuments that the article on the river in the English Wikipedia names as lying on it, from its source to its mouth | those records | Down the <river> |
   | a book | a `source` of the kind `book` | the places, monuments, objects and persons whose `src` or whose account names the book | those records | What <author> saw, or: What <book> tells |

   If a kind has fewer than five heads, the next heads of the other kinds fill its places in turn, in the order of this table. Then look at the whole: each of the fourteen rings is touched once or more, each of the five directions twice or more, and no more than ten candidates lie in one direction. While a ring or a direction is short, take the next head down the lists, kind by kind in the order of the table, that touches it, in place of the lowest candidate whose loss makes nothing short. A candidate **lies in** the direction that holds more than half of its stops, and **touches** every ring and every direction that a stop has. The one line of each says what is told, without a judgment.
3. A stop counts as **full** when its record exists and has two sources or more in `src`. `proof.py stories` prints for each candidate its direction and its full stops, and for all together the rings and directions.
4. **Choose nineteen by this rule,** with a small script, `docs/work-orders/proof/D-40-choose.py`, that reads `stories.json` and writes `taken`. (a) What is still missing: each ring that no chosen story touches counts 1; each direction counts 2, less the chosen stories that touch it, never below 0. “One hall, two uses” counts as chosen from the start. (b) Take the candidate that fills the most of what is missing. (c) If two fill the same, take the one with more full stops. (d) If they are still equal, take the first by the alphabet of the titles. (e) Skip a candidate that would make more than six of the twenty stories lie in one direction. (f) When nothing is missing, go on with (c), (d) and (e) until there are nineteen.
5. Write `docs/work-orders/stories-for-the-founder.md`: the nineteen, numbered 1 to 19 in the order in which the rule took them, each with its row, its stops and its sources; then the eleven that were not taken. The list is for the founder's information. Nobody waits for an answer. D-40a, D-40b and D-40c write the stories.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A subject of the frames, section 2, is never in the list, and no stop is a page under a frame: no Wadi Halfa 1964, no Mahdi, no gold of Amanishakheto, no caravan of people held as slaves told as an adventure.
- The rings 11 to 14 are touched by stories of books, songs, railways, dams and digs.
- A candidate without five stops that have a record is no candidate.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be found, or the rule ends with a ring or a direction still missing: hand over what there is, with the rings and directions that are thin.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py stories` | no fault: 30 candidates, 19 of them numbered, no stop without a record; the candidates, and the chosen with the first story, touch each ring once or more and each direction twice or more; at most 10 of the candidates and 6 of the twenty lie in one direction |
| `python3 -I docs/work-orders/proof/D-40-choose.py`, run twice, then `git diff --stat docs/work-orders/stories.json` | empty: the same nineteen in the same order |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the nineteen by title and line, for the founder's information.
