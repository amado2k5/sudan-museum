# D-64 · The pages about the museum

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-09; D-08; D-06; D-60 for the credits of the maps |
| May run beside | every other order of group B but D-66, which also writes `site/templates/tools.ts`: whoever merges second merges `main` first |
| Model | Opus; the reader Opus |
| Size | 9 pages, whose texts stand in `site/templates/tools.ts`; counted with `ls -d dist/about/*/ dist/about/index.html` piped to `wc -l` |
| Second reader | yes: every claim against a count or a file, every credit against its licence |

## Goal

A visitor can see who made this museum, from what, under which licences, what it does not have, and how to report a fault. Every sentence is true on the day it is read.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.32; `docs/engineering/05-editorial-frames.md`, section 4, sentence 9; `docs/engineering/decisions.md`.
- The engine's `contracts/library.md`, `contracts/maps.md` section 3.2 and `contracts/commons.md`: the credits.

## Inputs

- `site/templates/tools.ts`; `site/promises.json`; `schema/gaps.json`; `docs/work-orders/missing.md` of D-09.
- **Example:** the nine pages of the slice, which are true for the slice.
- `data/source/`, `data/media/`, `schema/sources.json`, `site/fonts/`. No record class is changed.

## Steps

1. Branch `wo/D-64-pages-about-the-museum` from `main`.
2. **How it was made.** `/about/method/` keeps its first sentence: “AI agents built this museum under the direction of the founder of islam.museum.” It says how a text is written, who reads it a second time (an AI model with no part in the writing), and what a quiet page is.
3. **The sentence on armed groups.** Section 4 of the frames, sentence 9, decided by the founder, and section 2.32 of the information architecture give two wordings of it. The frames stand above: `/about/names/` has sentence 9, to the letter, and no other wording of it stands anywhere on the site.
4. **Names:** the closed labels of `schema/perspectives.json`, each with one line on what it means; the order of the names; the notes on the lands whose status is disputed.
5. **Sources and licences:** one line for each source with its terms as its page prints them; the credits of pictures, maps, typefaces and data sets, word for word; what is read and cited only, and why.
6. **What is missing:** from `docs/work-orders/missing.md` and the frames: the accounts that have no source, the thin rings, the languages without a text. Plain sentences, counted.
7. **Privacy:** what the site stores and sends, read from the built files and the headers, not from a wish: the word typed into Find stands behind `#q=` and is not sent; the two names of `/meeting/` are sent.
8. Every number has a `data-claim`. The second reader checks each sentence against a file, a count or a licence page, one row each in `docs/work-orders/proof/D-64-reader.md`: page, sentence, the file, count or page, and last the answer. Repair and build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No praise of the museum. No claim that a check does not hold.
- The page says that lists of people who are left out exist and are private. It gives no number by list and no name.
- How to report a fault: the address of islam.museum's own page for it; no address of a private person.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a licence asks for a credit that the page's form cannot carry.

## Done when

| Command | Result |
|---|---|
| `for p in about about/method about/names about/sources about/data about/cite about/accessibility about/privacy about/colophon; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-64-reader.md 1` | every sentence that claims something, 0 open |
| `npm run check:built` | every `data-claim` equals its count |
| `tr -s ' \n' '  ' < dist/about/names/index.html` piped to `grep -c 'This museum names an armed group of the modern period only if it became a government, an army or a legal party'` | 1 |
| `grep -rl 'does not name armed groups of the modern period' dist` piped to `wc -l` | 0 |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the claims that were wrong and what they say now.
