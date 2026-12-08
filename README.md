[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/imnotripper/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/imnotripper/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

# VOICEMAIL — One-Line Memecoin Pitch

Entry for the [One-Line Memecoin Pitch bounty](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) on make.fun.

## The pitch

> VOICEMAIL: the coin that never picks up — it just lets your money leave a message after the beep, and never calls back.

An invented memecoin, pitched with a completely straight face: a coin whose entire utility is
ignoring you. The name and the line need each other — "never picks up", "leave a message after
the beep", "never calls back" only work because the coin *is* a voicemail.

## How it runs

`main.ts` (Node 22+) writes the one-line pitch to `/output/entry.txt` (119 characters, UTF-8,
inside the competition's 1–160 character gate).

```sh
node main.ts
cat /output/entry.txt
```

Verified locally (Node v24.22.1): writes the pitch byte-for-byte, 121 bytes / 119 characters.
`main.ts` also self-checks the 1–160 character gate before writing and fails loudly if the
pitch ever drifts out of range.

## Design notes

- **Name + pitch interdependence:** every beat of the line is a property of a voicemail.
- **First-read landing:** the joke pays off in one beat — a coin that ghosts you.
- **Quotable:** "VOICEMAIL" is one common word, strange enough as a coin to repeat the next day.
- **Straight-face pitch:** it reads like a real pitch with a mock use case (leave a message, wait).
- **Fresh angle:** no dogs, no moon, no rug-pull, no HODL — an everyday object instead of the
  obvious first memecoin joke. The name was checked against live token listings before
  submitting and is not a coin in circulation.

See `notes.md` for the full candidate list and the pairwise duel that picked this line.

## License

MIT — see [LICENSE](LICENSE).
