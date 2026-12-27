# D-72 · After the founder's first deploy

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-71; the founder's first deploy to production |
| May run beside | D-81 |
| Model | Sonnet |
| Size | one deploy; a second one of at most 50 changed files |
| Second reader | no |

## Goal

The open museum is looked at with the eyes of a visitor, and a small second deploy proves that a change costs few writes.

## Read

- The engine's `docs/runbook.md`, steps 9 and 10, “When a run fails” and “R2 writes are shared”.

## Inputs

- The run of the founder's deploy on GitHub, read only; `https://sudan.islam.museum/`; `docs/work-orders/launch.md`.
- Record classes: none is changed. Files that this order writes: one small, true repair in the museum, and `docs/work-orders/launch.md`.

## Steps

1. Read the log of the deploy and the result of the smoke test. Copy the numbers of files and writes into `docs/work-orders/launch.md`.
2. Look at the site as step 9 of the runbook lists it: one page of each of the 33 types of the information architecture, the field with a name in Arabic, a wrong address, the preview card: 36 looks, at 390 and at 1440 pixels, one row each in `docs/work-orders/proof/D-72-looks.md`.
3. Compare ten pages with the build: the same text and the same stamp.
4. Prepare a small second change that is worth making, for example ten repaired accounts. Predict the number of writes from the build's list of changed files, and write the number down **before** the founder runs it.
5. After the founder ran it: compare. A difference of more than 10% gets its cause, or a line in the pull request and a row for `engine` in `docs/work-orders/QUESTIONS.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The founder starts both deploys. This order starts none.
- If the smoke test failed: stop, and write to the founder with the log's own words and the runbook's step.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a page shows something that must not be public: tell the founder at once, by the page's address, without repeating what it shows.

## Done when

| Command | Result |
|---|---|
| `gh run view <the run> -R amado2k5/sudan-museum --log` piped to `grep -i smoke` | passed; the lines stand in the pull request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-72-looks.md 72` | the 36 looks of step 2 on two screens, and last what was seen; 0 open |
| `grep -c 'second deploy' docs/work-orders/launch.md` | 1: the predicted writes, the real ones, and the difference: within 10%, or its cause |

## Hand back

“Hand back, in every order” of this folder's README. Also: both numbers of writes.
