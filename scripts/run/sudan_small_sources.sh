#!/bin/zsh
# Sudan's small sources, one after another. Resume: run it again (what is saved is skipped).
cd /Volumes/LaCie/sudan-museum-raw || exit 1; export MUSEUM_RAW=$PWD
HARVEST_MANIFEST=copied xargs python3 -u scripts/copy_from_country.py /Volumes/LaCie/syria-museum-raw < sources-raw/copied-from-syria.txt >> logs/copied.log 2>&1
HARVEST_MANIFEST=files python3 -u scripts/files.py sudan >> logs/files.log 2>&1
HARVEST_MANIFEST=hdx python3 -u scripts/hdx.py sudan >> logs/hdx.log 2>&1
HARVEST_MANIFEST=zenodo python3 -u scripts/zenodo.py sudan >> logs/zenodo.log 2>&1
echo "small sources done $(date -u)" >> logs/files.log
