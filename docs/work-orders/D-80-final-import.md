# D-80 · The final import

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-65; `HARVEST-STATUS.md` gives Sudan as FINAL. Its last step, `check:launch`, needs the orders that fill the floors: D-02, D-06, D-10 to D-19d, D-20 to D-24, D-30a to D-31, D-40 to D-40c, D-50a to D-55, D-61 to D-63 |
| May run beside | D-70 to D-72 wait for it when it starts first; else nothing |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and the counts in the pull requests of D-02 to D-08. On 26 December 2026 the harvest had NOT STARTED |
| Second reader | yes: the report of removed records, and every new picture that waits or lost a flag |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import” and “The look at a picture” of this folder's README.
- The orders D-02 to D-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; the ledgers in `ingest/ledger/`; the settings files of D-02 to D-08.
- Every source that the pull requests of D-02 to D-08 list under “Not here yet”.
- **Example:** the pull requests of D-02 to D-08: the plan, the numbers and the reports stand there in the form that is wanted here.
- Record classes: all of them.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. Count the harvest, and put the table beside those of the pull requests: new sources, new paths, withdrawn paths.
3. For each source that is new, look into the order that names it (D-05 holders, D-06 sets, D-08 books) and switch it on in its settings file as that order says. A holder or a source that D-01 left out gets its row first, with the id of the engine's `contracts/objects.md`, section 5.
4. Plan the whole import. Read the list of records that would be removed. A record that has an account, a story stop or a framed page is not removed in silence: find why its source went, then repair or take the text out with it.
5. Import. Picture looks as in D-06, flags and gaps as in D-09, with `flags:lock`. Renew `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/missing.md`, `docs/work-orders/names.md` and `docs/work-orders/accounts.md`.
6. The accounts that are new in `docs/work-orders/accounts.md`: list them by order. If there are more than 30, the session that leads this folder writes follow-up orders; else write them here.
7. The pages that said “The museum has read no source of its own for …”: look whether the source is there now. If it is, the page's order is opened again, with two fresh readers. The same for the papers of the United Nations and UNESCO that the founder has saved since: the label and the sentence that waited for one are written now.
8. **The lines of the states:** `node .engine/bin/museum.ts unit-lines`. For each state and ring that has its first record now, write the line as D-65 says; for each that has lost its last one, take the line out; then `node .engine/bin/museum.ts unit-lines --fill`.
9. Second reader, checks, build, `addresses:lock`. An address that was public and is gone gets its row in `former` or `gone` of `schema/former.json`, **after the import and never before it**, because the import writes its own rows there: `node .engine/tools/ingest/former.ts` writes those whose heir it finds, and the rest is added by hand.
10. **`check:launch` runs only when all the orders of the head are merged.** If one of them is open, run `node .engine/bin/museum.ts check:launch --list` instead, copy its points into the pull request, and compare: none may come from this import. D-71 then runs `check:launch` itself.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists.
- A picture that must go is named for the founder by file, and deleted by the founder.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-80-reader.md` | one row for each removed record and each new picture that waited, and last the answer; 0 open |
| `python3 -I docs/work-orders/proof.py base` | 0 faults |
| `python3 -I docs/work-orders/proof.py pictures` and `python3 -I docs/work-orders/proof.py accounts all` | 0 waiting without a row in `docs/work-orders/QUESTIONS.md`; no record twice |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `python3 -I docs/work-orders/proof.py lines` | 0 faults |
| `node .engine/bin/museum.ts check:launch`, when every order of the head is merged; else `check:launch --list` | passes; else the list stands in the pull request, and no point of it comes from this import |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
