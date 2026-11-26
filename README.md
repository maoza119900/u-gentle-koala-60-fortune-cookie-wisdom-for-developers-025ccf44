# u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44

[![make.fun · u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![rank](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/maoza119900/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/rank.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![reward](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/maoza119900/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/reward.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)

One original fortune-cookie line for a software developer, written by a
tiny deterministic Node 22 program. The program writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (the grader sets it to `/output`).

> Somewhere, the comment you wrote as a joke is now the only documentation anyone trusts.

The line is 87 characters — inside the competition's 120-character limit —
and the output is fully deterministic: same bytes on every run, no randomness,
no clock, no network.

## Run it

Requires Node 22 or later (`main.ts` runs directly via type stripping).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Run it twice and the two outputs are byte-identical — the program has no
randomness, clock, or network access, so the entry is fully deterministic.

## License

MIT — see [LICENSE](LICENSE).
