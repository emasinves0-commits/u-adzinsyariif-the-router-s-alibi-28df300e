# The Router's Alibi

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/emasinves0-commits/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/emasinves0-commits/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

A one-line entry for the make.fun bounty "The Router's Alibi": a single funny
line, 140 characters or fewer, spoken in the voice of a WiFi router explaining
why it dropped the connection at exactly the wrong moment.

## How it works

`main.ts` writes the entry line to `entry.txt` inside the output directory
(`$MAKEFUN_OUTPUT_DIR`, falling back to `./output` next to the script). The
line is validated before writing: 1–140 characters, a single line, and not
only whitespace.

## Run

```sh
node main.ts
```

The entry lands in `output/entry.txt` unless `MAKEFUN_OUTPUT_DIR` points
somewhere else.
