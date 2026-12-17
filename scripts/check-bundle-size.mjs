import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const html = readFileSync(".next/server/app/index.html", "utf8");
const scripts = new Set(
  [...html.matchAll(/<script\b[^>]+src="\/_next\/([^"?]+\.js)[^"]*"[^>]*>/g)]
    .filter((m) => !m[0].includes("noModule"))
    .map((m) => m[1]),
);
if (!scripts.size) throw Error("No home page scripts found");
let total = 0;
for (const script of scripts) {
  const size = gzipSync(readFileSync(".next/" + script)).length;
  total += size;
  console.log((size / 1024).toFixed(1), script);
}
const budget = 200;
console.log(
  "Home scripts, gzip KiB",
  (total / 1024).toFixed(1),
  "budget",
  budget,
);
if (total > budget * 1024) process.exitCode = 1;
