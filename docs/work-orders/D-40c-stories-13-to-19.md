# D-40c · Stories 13 to 19

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-40 |
| May run beside | every other order of group B, the other two orders of stories among them; it shares `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | seven stories of 600 to 1,200 words, each with five to eight parts |
| Second reader | no: no story touches a subject of the frames |

## Goal

Seven more small coils can be read: the numbers 13 to 19 of the list, each told in turns from one real place or thing to the next.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.23; `docs/engineering/02-journeys.md`, section 2.3.
- “A text and its citations” and “The proof of a content order” of this folder's README.

## Inputs

- `docs/work-orders/stories-for-the-founder.md`, the numbers 13 to 19: title, line, kind, stops by record id, sources.
- **Example:** `content/en/story/one-hall-two-uses.md` with its `.cites.json`: the head has `title`, `kind` and `line`; a part has `:: place`, `:: period` and `:: see`.
- The records and accounts of the stops. Record class: none is changed.
- Files that this order writes: `content/en/story/<slug>.md`, one for each story, with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/D-40c-stories-13-to-19` from `main`. Look that each stop still has its record and no frame. A stop that has gone is replaced by the next full record of the same direction and ring, by the alphabet; if fewer than five are left, stop that story and write a question.
2. Write each story: an opening of 40 to 80 words, which is the middle of the coil and says what is told; five to eight turns of 80 to 180 words, each at its place, in its ring, with the records it names; a last turn that leads to one place. One citation or more for each turn, from at least three sources in the whole.
3. A road and a walk give the distance between the stops, as `proof.py road` prints it from the positions of the records (a straight line: say “about”). A life goes by dates. A craft shows the thing, the hand and the tool, each from a source.
4. A picture for a turn only when it passed its look.
5. Read each story aloud against its sources. A sentence that no source carries goes out.
6. Build; look at the list of the small coils, each new page, and the ring and direction pages that now list it; `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title and the stops are those of the list. Nobody swaps one story for another.
- No sentence on a subject of the frames beyond one dated line. No “imagine”, no invented speech, no feeling put into a person of the past.
- A road on which people were driven as slaves is not told as an adventure: its turn says so in a dated sentence, with the source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the material shows that a story touches a subject of the frames after all: it goes out of the list, and the question names it.

## Done when

| Command | Result |
|---|---|
| `git diff --name-only --diff-filter=A main -- content/en/story` piped to `grep -c '\.md$'` | seven: the numbers 13 to 19 of the list, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py parts` with the new stories | each 600 to 1,200 words and five to eight parts; each part a place with a record and a citation |
| `python3 -I docs/work-orders/proof.py cited 5/3` with the new stories | 3 sources or more in each |
| `for f in content/en/story/*.md; do s=$(basename $f .md); if ! test -f dist/story/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words, parts and sources of each story.
