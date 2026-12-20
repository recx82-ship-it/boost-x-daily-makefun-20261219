// Boost-X daily entry 2026-12-19, play code makefun-table-barge-pencil.
// Validates POSTS.json (1-4 X post URLs from @rexibeh8) and copies it to output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const data = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) throw new Error("POSTS.json must list 1-4 posts");
for (const p of data.posts) if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) throw new Error(`bad post url ${p}`);
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
console.log(`boost-x 20261219: handed in ${data.posts.length} quote-posts`);
