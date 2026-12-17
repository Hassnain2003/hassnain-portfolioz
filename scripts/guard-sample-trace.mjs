import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const data = JSON.parse(readFileSync("src/data/evaluations.json", "utf8"));
assert.equal(data.length, 30);
assert.equal(data.filter((r) => r.correct).length, 29);
assert.equal(new Set(data.map((r) => r.fault)).size, 6);
assert.equal(new Set(data.map((r) => r.fault + "-" + r.run)).size, 30);
for (const r of data) {
  assert(
    !r.fault.includes("sample") &&
      Number.isInteger(r.run) &&
      r.run > 0 &&
      r.run <= 5,
  );
  assert(r.wall_clock_seconds > 0 && r.tool_calls > 0);
  assert.equal(r.correct, r.predicted === r.fault);
}
console.log("Verified 30 run records across six faults");
