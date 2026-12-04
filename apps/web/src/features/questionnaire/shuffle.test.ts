import { test } from "node:test";
import assert from "node:assert/strict";
import { shuffle } from "./shuffle.ts";

test("shuffle preserves all elements and length, including empty and single arrays", () => {
  for (const items of [[], [1], [1, 2, 2, 3, 4]]) {
    const result = shuffle(items);
    assert.equal(result.length, items.length);
    assert.deepEqual([...result].sort(), [...items].sort());
  }
});

test("shuffle returns a new array without mutating its readonly input or elements", () => {
  const items = Object.freeze([
    Object.freeze({ id: "first" }),
    Object.freeze({ id: "second" }),
    Object.freeze({ id: "third" }),
  ]);
  const original = [...items];
  const result = shuffle(items, () => 0);

  assert.notStrictEqual(result, items);
  assert.deepEqual(items, original);
  assert.deepEqual(result, [original[1], original[2], original[0]]);
  assert.ok(result.every((item) => items.includes(item)));
});

test("shuffle uses the expected Fisher–Yates order with a fixed random sequence", () => {
  const values = [0.5, 0, 0.75];
  let calls = 0;
  const result = shuffle([1, 2, 3, 4], () => values[calls++]);

  assert.deepEqual(result, [4, 2, 1, 3]);
  assert.equal(calls, 3);
});
