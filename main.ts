// Ember Boost X Daily — entry for make.fun bounty boost-x-daily-20261129-0000
// (Node 22, standard library only).
//
// The entry itself is four posts on X, all from @reflyan95. Each one quotes,
// or replies directly to, a different newest post by @makefunai, and each
// post's own words carry make.fun (or @makefunai) plus one of this
// bounty's play codes. The posts are the entry: the house reads them from
// X and scores 2 points per repost, 2 per quote and 1 per like.
//
// This program has exactly one job. It reads POSTS.json from the repository
// root, checks that it really is a list of one to four X post addresses,
// and copies the file byte for byte into the grader's output directory.
// Nothing this program writes about the posts is scored.
//
// Local run (mirrors the grader's /bot and /output with env vars):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// What an X post address looks like, as X's Share button gives it:
// https://x.com/<handle>/status/<digits>. The house also reads the same
// address on twitter.com (with www. or mobile. in front), and the
// /i/web/status/<digits> form X uses on the web, so accept those forms
// too; anything else is not a post address we can hand in.
const POST_ADDRESS =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/(?:[A-Za-z0-9_]+\/status|i\/web\/status)\/\d+$/;

function fail(message: string): never {
  console.error(`Ember Boost X Daily: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, "POSTS.json");
const destPath = join(OUTPUT_DIR, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read POSTS.json from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object shaped like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must hold a "posts" list');
}

// This bounty takes one to four posts: one post of ours per make.fun post,
// and no more than four in the list, duplicates included.
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !POST_ADDRESS.test(post)) {
    fail(`not an X post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    fail(`post named twice: ${post}`);
  }
  seen.add(post);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(sourcePath, destPath);
console.log(`Ember Boost X Daily: copied ${posts.length} post(s) to ${destPath}`);
