# D-62 · The graph

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09 |
| May run beside | every other order of group B |
| Model | Haiku |
| Size | the number of records after D-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 and 289,000); the floor of today is `floors.min_nodes` of `museum.json` |
| Second reader | no |

## Goal

The connections of the museum fit into the graph database with room to spare, and “Where two names meet” finds a way between the things that a visitor picks.

## Read

- The engine's `docs/engineering/05-graph.md`; `docs/engineering/03-information-architecture.md`, section 2.31.
- `schema/graph.json`; `floors` in `museum.json`.

## Inputs

- `data/`; `node .engine/bin/museum.ts graph:plan`. **Example:** the slice's own plan: run it on `main` first, and note the number.
- Not to be touched: the database. This order writes no node.

## Steps

1. Branch `wo/D-62-graph` from `main`. `node .engine/bin/museum.ts graph:plan --summary "$MUSEUM_WORK/graph.md"`. Write down nodes, relations and the largest classes.
2. If a number is above 85%: leave out of the projection first the villages without a relation of their own beyond `in_area`, then the works without a page, through `schema/graph.json`. Plan again.
3. Write the planned numbers into `docs/work-orders/STATE.md` as the proposal for `floors.min_nodes`: 80% of the planned nodes, rounded down to a thousand, when that is above the floor of today. If the plan has fewer nodes than the floor of today, the floor stays, and the number is a question for the founder. `museum.json` is not changed here.
4. Choose twelve pairs that a visitor would think far apart, of different rings and directions, with a way of three to six steps. No pair has a page under a frame at an end. Read each way aloud: every step is a true sentence with a source. One row for each pair in `docs/work-orders/proof/D-62-pairs.md`: the two ids, the way, its steps, and last “true, each step has a source”. The live service is not asked: the ways are read from `graph:plan` and the records.
5. Check, build, look at `/meeting/` with and without scripts: without them the page says that it needs a script.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The projection leaves records out of the graph, never out of the museum.
- A relation that a frame governs (who conquered, who enslaved, who belongs to whom) is not used as a step of a chosen pair.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is above the limit after both cuts of step 2;
- the plan has fewer nodes than `floors.min_nodes`: no floor is lowered.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations |
| `grep D-62 docs/work-orders/STATE.md` | the planned nodes and relations, and the proposal for `floors.min_nodes`, or the row of the question |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-62-pairs.md 12` | 12 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the numbers of the plan before and after; the classes that were cut.
