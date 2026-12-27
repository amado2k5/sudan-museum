# D-05 · Objects from the open collections

| | |
|---|---|
| Museum | The Confluence, the museum of Sudan (`amado2k5/sudan-museum`) |
| Needs | D-04; E-13; the state of Sudan in `HARVEST-STATUS.md` is GROWING or FINAL |
| May run beside | D-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | not measured: `contracts/objects.md`, line 45, says that Sudan has no lines yet. Estimated 300 to 3,000 records: the collections of the digs of Kerma, Napata, Meroe and Faras |
| Second reader | yes: 100 objects chosen as every n-th, each against its holder's page; every sentence about where an object came from |

## Goal

The things of this land that stand in open collections abroad have their page, filed under the place that they come from. Each page says “In the care of” its holder and how it came there, in the holder's words.

## Read

- The engine's `contracts/objects.md`, whole: sections 4, 8 and 11.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.18 and 2.21; `docs/engineering/05-editorial-frames.md`, the last row of section 2, and “Pictures” under it.

## Inputs

- Manifest sources, when they have lines: `met`, `walters`, `cleveland`, `aic`, `mia`, `smithsonian`, `wellcome`, `penn-museum`. Count them on the day.
- Record classes: `object`, `media`, `holder`. Example, `data/object/selected-first-00.jsonl`: `object/letter-to-the-king-of-dongola`, with its holder `holder/museum-of-islamic-art-cairo`. The slice has no example of `media`: see the engine's `fixture/data/media/test-00.jsonl`.
- Not to be touched: the three letters of the slice.

## Steps

1. Read `HARVEST-STATUS.md` and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","walters","cleveland","aic","mia","smithsonian","wellcome","penn-museum"], less those that have no line yet; `units` ["chndm","saam","fsg"]. **`penn-museum` is switched on here,** because its digs at Karanog, Buhen and Areika lie in Nubia: D-01 wrote its two rows. `nmnhanthro` stays off: most of its rows have no picture and many name a grave.
3. `home`: "sudan*", "nubia*", "kush*", "cush", "kerma", "napata", "nuri", "el kurru", "el-kurru", "gebel barkal", "jebel barkal", "meroe", "meroë", "meroitic*", "kawa", "sanam", "soleb", "sedeinga", "semna", "kumma", "uronarti", "mirgissa", "buhen", "faras", "old dongola", "soba", "sennar", "khartoum", "omdurman", "suakin", "kordofan", "darfur". `elsewhere`: "aswan", "luxor", "thebes", "cairo", "ethiopia", "eritrea", "chad", "congo*", "uganda", "kenya". `not_the_country`: ["french sudan","western sudan","soudan français"]: in older books these name the land that is Mali today.
4. “Nubia” alone names a region in two countries. Such an object gets its ring and the tie “from Nubia, whose land lies in today's Egypt and Sudan”, and no `found_at`. An object whose find-place lies north of the border of today (Karanog, Areika, Qustul, Ballana) is told as a thing of Egyptian Nubia: it is kept when its ring reaches there, as `place/qasr-ibrim` is, and its page says “in Egypt today”.
5. `places`: rows `{ "word", "name", "id", "line" }`, one for each word of `home` that names a site: “Kerma” Q1107569, “Napata” Q743282, “Jebel Barkal” Q499019, “Meroë” Q5780, “El-Kurru” Q2119834, “Nuri”, “Kawa, Sudan”, “Soleb”, “Semna (Nubia)” Q1485667, “Uronarti” Q496002, “Mirgissa”, “Buhen” Q1002656, “Faras” Q584387, “Old Dongola” Q433112, “Soba (city)”, “Sennar” Q611867, “Suakin” Q571215, “Khartoum”, “Omdurman”. `line` is the path of the file in which the item stands: search the entity files for `'"title": "Q…"'`, with a space after the colon. **The country itself has a row too:** `{ "word": "sudan", "name": "Sudan", "id": "Q1049", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Sudan” has no edge to a place. The Penn Museum is on, and 310 of its rows say “Sudan” alone: with this row they pass step 3 of section 11, so count them in the plan.
6. **One step for all holders**, after `wikidata` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask.
7. Read the list “things from graves” and the flags. **Human remains are records in words, without a picture, always** (decision D10 of the museum): the flag, not the caption, decides, and a coffin that shows the body counts as remains.
8. Read the ten objects with the longest provenance. The museum repeats the holder's words: “excavated”, “assigned to the museum in the division of finds”, “purchased”. It never calls a thing a gift or a find of its own accord.
9. Second reader, repair, then the end of “Run an import”. The pictures wait for D-06.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum or the Smithsonian; the British Museum's site is closed to us (`schema/closed-sites.json`): a link only.
- A wall painting of Faras or Old Dongola has a record and no picture until its look (D-06).
- An object that was looted since April 2023 is not marked as such here: D-52 and D-55 tell it from UNESCO's words.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- a holder states that a thing was asked back or returned: note it for D-55.

## Done when

| Command | Result |
|---|---|
| `wc -l data/object/*.jsonl` | the number of the plan and three letters more; it is named by holder |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/D-05-reader.md 100` | 100 rows, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `cat data/object/*.jsonl` piped to `grep -vc held_by` | 0 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place.
