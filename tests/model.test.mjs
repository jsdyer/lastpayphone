import test from "node:test";
import assert from "node:assert/strict";
import { wall } from "../web/model.mjs";
test("The wall switches measure, not the denominator year", () => {
  const data = [
    [2013, 84870, 0, 0, 0, 559.15],
    [2025, 13429, 0, 0, 0, 96.91],
  ];
  assert.equal(wall(data, 2025, "count").lit, 16);
  assert.equal(wall(data, 2025, "revenue").lit, 17);
  assert.equal(wall(data, 2013, "count").lit, 100);
});
