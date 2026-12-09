# Famous Last Words Before Prod Breaks

[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/c/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/daviddika/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/rank.svg)](https://make.fun/c/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/daviddika/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/reward.svg)](https://make.fun/c/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for the [Famous Last Words Before Prod Breaks](https://make.fun/c/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) bounty on make.fun.

## The entry

> Ship it — the canary died, but canaries are dramatic.

(53 characters.)

## How it works

`main.ts` (Node 22) writes the single entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` when that variable is unset). It is fully deterministic —
no network, no randomness, no clock — so every run writes identical bytes, and it
self-validates the 1–140 character gate before writing.

## Run

```sh
node main.ts
```
