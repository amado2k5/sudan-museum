#!/bin/zsh
# Sudan's heights ($1 = pid to wait for) and land cover ($2 = pid to wait for): one job per host. Resume: run it again.
cd /Volumes/LaCie/sudan-museum-raw || exit 1; export MUSEUM_RAW=$PWD
( while kill -0 $1 2>/dev/null; do sleep 60; done; HARVEST_MANIFEST=dem-margin python3 -u ../country-museums/tools/dem_margin.py land/copernicus-dem-glo30 3 24 21 39 >> logs/dem.log 2>&1 ) &
( while kill -0 $2 2>/dev/null; do sleep 60; done; HARVEST_MANIFEST=land-big python3 -u scripts/big_files.py sudan-land-big >> logs/land-big.log 2>&1 ) &
wait; echo "land ended $(date -u)" >> logs/land-big.log
