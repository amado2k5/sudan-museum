# sudan.islam.museum: the ground work, folder by folder

Gathered on 27 December 2026 by Claude Code (Opus 5.6). Every downloaded file has one line in `manifests/harvest_manifest-<harvester>.jsonl` with its source, address, licence, checksum, size and time. `manifests/harvest_manifest.classified.jsonl` holds all lines together, each with a class of licence. `START-HERE.md` says what is still running.

**Scope.** Today's Sudan in every era: the first people, Kerma, Kush at Napata and Meroe, the Christian kingdoms of Nobadia, Makuria and Alwa, the Funj and Darfur, the Turkiyya, the Mahdiyya, the Condominium, independence, and today. The south is told as part of it up to 9 July 2011. Contested history is told with labelled perspectives.

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `index/wikidata/compact.jsonl.gz` | 51,051 items, one line each | `scripts/run/sudan_wikidata.sh` | CC0 | The backbone for facts, never for prose. It still holds items the lists leave out |
| `wikidata/` | The full Wikidata files behind it | `scripts/wikidata.py`, `wikidata_extra.py` | CC0 | Read the compact file instead |
| `index/must-not-miss/` | States, rulers, people, places, buildings, events and works | `scripts/must_not_miss.py sudan` | CC0 | Every row gets a record or a written reason. The order follows fame on Wikipedia: weigh the eras yourself |
| `index/gazetteer/` | 38,357 places in Sudan, 9,017 in South Sudan | `scripts/gazetteer.py`, `gazetteer_join.py` | CC0 (Wikidata), ODbL (OpenStreetMap) | Keep the two files apart |
| `places/` | Outlines of both countries and their states; settlements, railways, rivers; Pleiades, AWMC, al-Thurayya, Natural Earth; `disputed/` | `scripts/files.py`, `hdx.py`; the ancient layers copied from the Syria folder | One licence for each file, in the manifest | A border is one source's line: name the source |
| `land/` | Copernicus heights, ESA land cover | `scripts/big_files.py` | Copernicus licence; CC BY 4.0 | Credit DLR and Airbus for the heights |
| `datasets/zenodo/` | Dotawo 1 to 9, Old Nubian and Arabic texts, Griffith's Meroitic and Christian studies, Dinka and Zaghawa papers of 1910 to 1917, grammars and word lists | `scripts/zenodo.py sudan` | One licence for each record. 13 are read and cite only | The best source of texts with their editions |
| `articles/pmc/` | 34 open research articles | `scripts/articles.py sudan` | CC BY family | Cite |
| `articles/sudan-and-nubia/` | The journal of the Sudan Archaeological Research Society, issues 1 to 29; `_index.json` lists all 480 articles | `scripts/sudan_nubia.py` | Copyright of the authors: read and cite only | The excavation reports: Kawa, Kurgus, Gabati, Dangeil, the Fourth Cataract and many more |
| `articles/<publisher>/` | Open articles picked by title | `scripts/article_pdfs.py sudan` | CC BY or CC BY-SA, read on each page | Cite. `_link_only.json` lists the others with the reason |
| `modern/treaties/` | 142 agreements of 1992 to 2024 in full (`pa-x/`), the Nile Waters agreement of 1959, the Abyei award of 2009 | `scripts/files.py sudan-docs` | Read and cite only | `sudan-corpus.csv` has one agreement in each row, with its text |
| `modern/law/constitute/` | The constitutions of 2005, 2011 (South Sudan) and 2019 in English | `scripts/files.py sudan-docs` | Read and cite only | Cite article numbers |
| `texts/wikisource/` | The Sudan Convention of 1899, the Machakos Protocol, resolutions of the Security Council; in Arabic the constitutions since 1956 and the speech of independence | `scripts/wikisource.py sudan` | CC BY-SA 4.0 for the copy; the text as its page says | Check each text against its source before a quotation |
| `modern/hdx/`, `modern/world-bank/` | Population and other figures, World Bank indicators for both countries | `scripts/hdx.py`, `files.py` | One licence for each file | Give source and year with each figure |
| `met-open-access/`, `cleveland-open-access/`, `museums/` | Objects of nine museums. Pictures were saved for the Met (81) and Cleveland only | the museum scripts, `scripts/run/sudan-open-museums-*.sh` | CC0 mostly; one licence for each line | Correct the country of Penn's Faras and Buhen (decision 14) |
| `periods/periodo/` | Definitions of periods with their sources | `scripts/files.py` | CC0 | Names and dates of the eras |
| `scripts-and-languages/` | Typefaces and Unicode charts for Meroitic and Coptic with Old Nubian; the Declaration of Human Rights in five languages; short stories in three | `scripts/files.py` | OFL; Unicode terms; each story its own licence | Name the translator of each story |
| `scripts/countries/sudan-*` | The lists: 93 books, 173 Commons sets, 141 articles, 48 Zenodo records, documents | written by hand | none | Add to a list, then run its script again |
| `sources-raw/` | Decisions, the check of the archive.org scans | the ground work | none | Read `decisions.md` first |

Not taken, with the reasons: `sources-raw/decisions.md`, points 9 to 25.
