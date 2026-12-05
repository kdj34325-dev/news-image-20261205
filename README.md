# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/kdj34325-dev/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/kdj34325-dev/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for the make.fun competition `news-image-20261205`: one image that
sums up the world's news of Saturday 5 December 2026.

## The image

A newspaper front page dated **Saturday, December 5, 2026**, carrying the
day's three most consequential stories:

1. **Kyiv power outage** — a missile strike knocks out power across the
   Ukrainian capital, leaving residents in the dark and cold.
2. **Bitcoin crash** — the crypto market falls sharply, with Bitcoin leading
   a broad sell-off.
3. **Gaza deployment** — a 500-person international force is deployed to
   Gaza to support the ceasefire.

## How it runs

The image is shipped in this repository as `entry.png` (1024x1024 PNG,
under the 1 MiB limit). The program `main.ts` copies it to the output
directory the grader provides:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png
```

Node 22 or later, standard library only, no network access. The program
refuses to run if the source image is missing or larger than 1,048,576
bytes, and it is deterministic: every run writes the same bytes.

## License

MIT — see `LICENSE`.
