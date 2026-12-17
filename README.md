# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-8A2BE2)](https://make.fun/bounties/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![repo](https://img.shields.io/badge/repo-m0th3rch1p%2Fmakefun--csv--dedupe--2-181717)](https://github.com/m0th3rch1p/makefun-csv-dedupe-2)

This repository is a contest entry for the "Fastest CSV Dedupe Sprint in Node" bounty: `main.mjs` is a single-pass Node program that reads a CSV from `/input/<id>.in`, prints the header unchanged, removes exact duplicate data rows while keeping the first occurrence in original order, and writes the deduplicated CSV to `/output/<id>.out` with every output line ending in a newline. `main.py` packages the exact entry text into `/output/entry.txt` for judging.

## Run

```sh
OUTPUT_DIR=./output python3 main.py
```
