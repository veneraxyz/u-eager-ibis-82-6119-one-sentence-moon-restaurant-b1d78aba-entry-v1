# One-Sentence Moon Restaurant Review

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun)
[![rank](https://make.fun/badge/veneraxyz/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-entry-v1/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/veneraxyz/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba-entry-v1/reward.svg)](https://make.fun)

Entry for **u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba** — "One-Sentence Moon Restaurant Review" ($2, winner-takes-all).

## What it is

`main.ts` is a plain TypeScript program (stdlib only) that writes exactly one
sentence — a restaurant review of the Moon, as if the critic just ate there —
to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, falling back to
`/output`).

## The sentence

> No atmosphere in the dining room — literally — so I ate the $400 tasting
> menu through a helmet, tasted nothing but recycled air, and still tipped,
> because Earth rising over the grey plain is the only course worth coming
> back for.

229 characters, one sentence, one terminal period. The single comic idea is
the Moon's literal lack of atmosphere: you eat through a helmet and taste
nothing — yet the view of Earth rising is worth the $400 cover anyway.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
