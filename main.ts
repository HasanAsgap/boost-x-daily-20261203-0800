// Boost X Daily — 3 Dec 2026 edition (boost-x-daily-20261203-0800).
//
// The entry is the four X posts themselves: each one quotes a different new
// @makefunai post, in its own words, carrying a make.fun link, the @makefunai
// tag and this edition's play code. This program does the only job the
// bounty asks of code: it carries POSTS.json (the list of the four posts'
// addresses) from the repository root into the output directory and exits 0.
// It runs twice in grading and must write the same bytes both times, so it
// reads nothing but POSTS.json, writes nothing but that same file, and never
// touches the network, the clock or anything random.
//
// Run it locally from the repository root with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// the /bot and /output directories the grader mounts.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(source, target);
  // Fail loudly instead of shipping a broken list: the copied file must
  // parse as JSON and hold a non-empty posts array.
  const listed = JSON.parse(readFileSync(target, 'utf8')) as { posts?: unknown };
  if (!Array.isArray(listed.posts) || listed.posts.length === 0) {
    throw new Error('POSTS.json holds no posts list');
  }
} catch (error) {
  console.error(`could not copy POSTS.json from ${source}: ${(error as Error).message}`);
  process.exit(1);
}
