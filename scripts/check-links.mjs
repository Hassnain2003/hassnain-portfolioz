import { readdirSync, readFileSync, existsSync } from "node:fs";
import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
const folder = ".next/server/app/";
const pages = new Map(),
  host = "https://hassnain-portfolioz.vercel.app";
for (const file of readdirSync(folder, { recursive: true }).filter(
  (f) => f.endsWith(".html") && !f.startsWith("_"),
)) {
  const url = file === "index.html" ? "/" : "/" + file.slice(0, -5);
  const doc = new JSDOM(readFileSync(folder + file, "utf8"), {
    url: host + url,
  }).window.document;
  pages.set(url, {
    ids: new Set([...doc.querySelectorAll("[id]")].map((n) => n.id)),
    links: [...doc.querySelectorAll("a[href], img[src]")].map(
      (n) => n.href || n.src,
    ),
  });
}
assert(pages.has("/") && pages.has("/projects/agentdine") && pages.size > 30);
for (const [from, p] of pages)
  for (const link of p.links) {
    const url = new URL(link);
    if (url.origin !== host) continue;
    const path = url.pathname;
    const target = pages.get(path);
    assert(
      target || existsSync("public" + path),
      from + " has a broken link to " + link,
    );
    if (url.hash)
      assert(
        target?.ids.has(url.hash.substring(1)),
        from + " has a missing anchor " + link,
      );
  }
console.log(
  "Checked internal links, images and fragment destinations on",
  pages.size,
  "built pages",
);
