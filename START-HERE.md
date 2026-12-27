# sudan.islam.museum: start here

This is the ground work for the museum of Sudan: the sources, the lists and the notes a builder needs. The museum itself is built from the work orders in `docs/work-orders/` of `amado2k5/sudan-museum`.

**Where things live.** The working folder is `/Volumes/LaCie/sudan-museum-raw`. Git holds the scripts, the source lists, the check lists, the manifests and these notes. Books, pictures, data and large indexes stay on the drive. Set `MUSEUM_RAW=/Volumes/LaCie/sudan-museum-raw` before you run a script.

## Read in this order

1. `sources-raw/decisions.md`: what was decided while gathering, the traps, and what may not be shown.
2. `GROUNDWORK.md`: every folder with its source, script, licence and use.
3. `groundwork-summary.json`: the counts on the disk. Run `python3 scripts/groundwork_summary.py` for fresh ones.

## State on 27 December 2026, about 09:45 UTC

**Ready**

- Wikidata: 51,051 items in `index/wikidata/compact.jsonl.gz`, for Sudan and South Sudan.
- Check lists in `index/must-not-miss/`: 38 states and dynasties (10 with rulers, 2,268 ruler rows; read the office first: decision 6), 1,495 people, 1,000 places, 162 buildings and sites, 101 events, 32 works. 7 rows were left out by the hard block.
- Places: 38,357 in Sudan and 9,017 in South Sudan, two separate files.
- Land: heights and land cover for 21.5 to 39 E, 3 to 23.5 N. Outlines of both countries, their states and districts. The disputed areas with each claimant.
- Museums: nine are done. Penn has 5,838 records, the Smithsonian's libraries 2,548.
- Open data and texts on Zenodo: 48 records asked, one of them closed. Dotawo 1 to 9 and Griffith's Meroitic studies are among them.
- Agreements and laws: 142 peace agreements in full, 1899, 1959, the Abyei award, the constitutions, resolutions of the Security Council.
- Articles: 34 from PubMed Central.

**Not ready**

- "Sudan & Nubia" (480 articles) and 141 other open articles: arriving now.
- Books: 93 are on the list. None has arrived.
- Pictures from Wikimedia Commons: 173 sets, at most 9,545 files. None has arrived.
- Text recognition (OCR): not started. It needs the books.
- Missing: the Addis Ababa Agreement of 1972, UN reports, papers of the International Criminal Court, a line for al-Fashaga, texts in Zaghawa (decisions 22 to 25), and the books of decision 9.

## Jobs

Each job can be started again: it skips what its manifest already holds. First check that it is not running (`ps -p <pid>`).

| Job | Pid | Log | Start again |
|---|---|---|---|
| "Sudan & Nubia" | 70483 | `logs/sudan-nubia.log` | `HARVEST_MANIFEST=sudan-nubia python3 -u scripts/sudan_nubia.py` |
| Open articles | 76928 | `logs/articles-publishers.log` | `HARVEST_MANIFEST=articles-publishers python3 -u scripts/article_pdfs.py sudan` |
| Treaties, constitutions, Wikisource | 59971 | `logs/docs.log` | `scripts/run/sudan_docs.sh` |
| Books, then their index | 82562, waits for Yemen's books (79460) | `logs/books-waiter.log` | `scripts/run/sudan_books_after_yemen.sh <pid to wait for>` |
| Commons pictures, then the picture check | 26174, waits for Yemen's pictures (79470) | `logs/commons-waiter.log` | `scripts/run/sudan_commons_after_yemen.sh <pid to wait for>` |

One download at a time from archive.org, two Commons jobs and two OCR workers at most on the whole Mac.

## When the jobs have ended

1. Look at the pictures: no picture of the war, no dead or wounded, no enslaved people, no human remains (decisions 13 and 16).
2. Queue the books for OCR.
3. Run `scripts/manifest_index.py sudan`, `scripts/classify_manifest.py` and `scripts/groundwork_summary.py`.
4. If the check lists were built again, repeat the safety reading before anything becomes public.
