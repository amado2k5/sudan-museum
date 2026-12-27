#!/bin/zsh
# Treaties, constitutions, resolutions and texts in the languages (27 December 2026)
cd /Volumes/LaCie/sudan-museum-raw; export MUSEUM_RAW=$PWD
HARVEST_MANIFEST=docs-files python3 -u scripts/files.py sudan-docs
HARVEST_MANIFEST=wikisource python3 -u scripts/wikisource.py sudan
echo chain-done
