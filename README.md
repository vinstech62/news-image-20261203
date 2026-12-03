# The World in One Page — Thursday, 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/vinstech62/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/vinstech62/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A make.fun bounty entry for **news-image-20261203**: one image summing up
the world's news of Thursday 3 December 2026.

## What the image shows

A newspaper-style front page, "THE WORLD IN ONE PAGE", dated Thursday,
3 December 2026. The lead story is Kim Jong Un's historic state visit to
China — the first state visit by a North Korean leader since 1982 — with six
more of the day's stories:

1. UN: war crimes in Lebanon
2. Nvidia grilled over China chips
3. Germany: €6.7bn space defence
4. Israel razes six West Bank outposts
5. Migrant boat toll may reach 224
6. Russia strikes kill 25 in Ukraine

Every headline was checked against news reports of the day (Reuters world
news summary of 3 December 2026 and same-day reporting). The image was
generated in the build session and stored in this repo; the program only
copies it, so the run is fully deterministic and needs no network.

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024×1024 PNG, under 1 MiB). Without
`MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.png`. The program also
checks the image against the gate limits (PNG/JPEG magic, ≤1 MiB,
≤1024×1024) and prints any refusal to stderr.

## License

MIT — see `LICENSE`.
