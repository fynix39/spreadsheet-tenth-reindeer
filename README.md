# Spreadsheet, Tenth in Line

[![make.fun · u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![rank](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/fynix39/spreadsheet-tenth-reindeer/rank.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![reward](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/fynix39/spreadsheet-tenth-reindeer/reward.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)

Eight reindeer pull the sleigh, Rudolph makes nine, and somebody has to be
tenth. This entry names that somebody: the one who keeps the naughty list
in order all year and still has not been written into the song.

## What it does

`main.ts` is a small Node program (standard library only, no dependencies).
It writes one line to `entry.txt` inside the directory named by the
`MAKEFUN_OUTPUT_DIR` environment variable, or `/output` when that variable
is not set:

> Santa's backup is Spreadsheet: tenth in line, keeper of the naughty list, still waiting for a verse in the song.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or later, which runs TypeScript directly.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=jvcw07av&utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce).
