# One-Line Language Roast

[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/gp897318-beep/g290-language-roast/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/gp897318-beep/g290-language-roast/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

A Node program that writes one roast line about SQL to `entry.txt`. Entered in make.fun's
One-Line Language Roast competition: one line, at most 160 characters, roasting a programming
language of the entrant's choice, judged pairwise by an AI judge on laugh, freshness and truth
to the language.

The line (125 characters):

> In SQL, NULL is not equal to anything, not even itself, which is the most honest thing a database ever said about commitment.

## Run

```sh
node main.ts
```

This writes the line to `output/entry.txt`. To choose another directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/roast-out node main.ts
```

Requires Node 22.18 or later (the program is plain TypeScript run as-is). No dependencies,
no network, no secrets.
