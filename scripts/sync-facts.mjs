import ts from "typescript";
import { readFileSync, writeFileSync } from "node:fs";
const root = new URL("../src/data/", import.meta.url);
const src = readFileSync(new URL("facts.ts", root), "utf8");
const { outputText } = ts.transpileModule(src, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});
const { facts: f } = await import(
  "data:text/javascript;base64," + Buffer.from(outputText).toString("base64")
);
const body =
  [
    "# " + f.name,
    "Generated from `facts.ts` with `npm run facts:sync`.",
    f.role + " · " + f.location + " · Available " + f.availability,
    f.bio,
    f.education,
    "## Contact",
    Object.entries(f.links)
      .map(([k, v]) => "- " + k + " — " + v)
      .join("\n"),
    "## Projects",
    ...f.projects.map((p) =>
      [
        "### " + p.name,
        p.status,
        p.context,
        p.description,
        p.detail,
        p.result,
        p.tags.join(", "),
        p.live,
        p.repo,
        p.demo,
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
    "## Experience",
    ...f.experience.map((e) =>
      [
        "### " + e.employer,
        e.role + " · " + e.period + " · " + e.location,
        ...e.description,
      ].join("\n\n"),
    ),
    "## Skills",
    ...f.skills.map((s) => s.area + " — " + s.items.join(", ")),
    "## Leadership",
    ...f.leadership.map(
      (l) => l.organization + " · " + l.role + " · " + l.period,
    ),
  ].join("\n\n") + "\n";
const out = new URL("facts.md", root);
if (process.argv.includes("--check")) {
  if (readFileSync(out, "utf8") !== body) throw Error("Run npm run facts:sync");
} else writeFileSync(out, body);
