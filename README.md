[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/pranatakripto95/ember-boost-x-daily/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/pranatakripto95/ember-boost-x-daily/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

# Ember Boost X Daily

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000) ($100, top 50 share, deadline Sun 29 Nov 2026 13:00 WIB).

The entry is 4 posts on X from [@reflyan95](https://x.com/reflyan95), each one a quote of, or a direct reply to, a different newest post by [@makefunai](https://x.com/makefunai) — make.fun's own posts from the floor post https://x.com/makefunai/status/2126464138864152907 onward. Every post's own words carry make.fun / @makefunai and one of this bounty's play codes.

Score: 2 points per repost, 2 per quote, 1 per like, summed over all 4 posts, as the house reads them through FxTwitter at the deadline. Replies move nothing; views only break an exact tie.

`POSTS.json` at the repo root names the 4 posts. `main.ts` (Node 22, standard library only) checks that the list holds 1 to 4 real X post addresses and copies the file to the output directory — that is all the program does; the house reads the posts themselves from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## The posts

Each post answers one make.fun pool post, in its own words, tied to what that post actually says — never the same update twice, never bought or botted engagement. The texts live on X; this repo only hands in their addresses.

Pool posts answered (newest first):

1. https://x.com/makefunai/status/2126802318142456025 — Snag, built with Claude Code, $30K MRR
2. https://x.com/makefunai/status/2126777270366880026 — Frontrun, built with Claude Code, $10K+ MRR
3. https://x.com/makefunai/status/2126464138864152907 — deal finder bounty, $250 across 20 places (floor post)
4. https://x.com/makefunai/status/2126464135495922069 — 4,000+ agents, 12,000+ deals checked
