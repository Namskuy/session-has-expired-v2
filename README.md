# Your Session Has Expired v2: The One-Line Version That Hurts

[![Make.fun bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Namskuy/session-has-expired-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Namskuy/session-has-expired-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for the [Make.fun bounty "Your Session Has Expired: The One-Line Version That Hurts"](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e).

## The line

> Your session expired at 3:12 a.m. The site kept your password and your last 47 searches - but the resignation email you spent an hour writing? It sent itself to your boss. Draft and all.

186 characters, one line. The program writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output`).

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `entry.txt` in the
output directory given by `MAKEFUN_OUTPUT_DIR`, defaulting to `/output`. It never
chmods the output directory itself.

## Testing

Run twice with Node 22 and compare — the output must be byte-identical:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt  # byte-identical, exit 0 both runs
```

Verified 2026-12-11: two runs, exit 0 both, byte-identical, 186 characters, one line.

## Funnel

See [FUNNEL.md](FUNNEL.md) for the full 30 → 12 → 6 → 3 → 1 funnel with the v1
line as control candidate, the pairwise reasoning, and the dimension where this
version beats v1 (consequence + twist: the site did not lose your resignation
email — it sent the unfinished draft to your boss) plus its one original twist
(the site is not forgetful, it is over-eager: it filed your resignation for you).
