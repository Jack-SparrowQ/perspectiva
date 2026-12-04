import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateAnswers } from "./evaluateAnswers.ts";
import type { Question } from "@/types/question";
import type { PatternCognitive } from "@/types/patternCognitive";
import type { UserAnswers } from "@/types/userAnswers";

const patterns: PatternCognitive[] = ["limited", "first", "second"].map((id) => ({
  id,
  name: id,
  definition: id,
}));

const questions: Question[] = [
  {
    id: "q1",
    title: "First question",
    scenarioContext: { title: "Scenario", description: "Scenario" },
    options: [
      { id: "a1", label: "Selected", weights: { limited: 1, first: 0.5, second: 0.25 } },
      { id: "a2", label: "Alternative", weights: { limited: 0.5, first: 1 } },
      { id: "a3", label: "Unweighted", weights: {} },
    ],
  },
  {
    id: "q2",
    title: "Second question",
    scenarioContext: { title: "Scenario", description: "Scenario" },
    options: [
      { id: "b1", label: "Selected", weights: { first: 0.25, second: 0.5, limited: 0 } },
      { id: "b2", label: "Alternative", weights: { first: 1, second: 0.75 } },
      { id: "b3", label: "Unweighted", weights: {} },
    ],
  },
];

test("a pattern weighted in only one question sorts last and cannot be selected", () => {
  const output = evaluateAnswers({ q1: "a1", q2: "b1" }, questions, patterns);
  assert.deepEqual(output.results.map((p) => p.id), ["second", "first", "limited"]);
  assert.equal(output.results[2].normalized, 100);
  assert.equal(output.results[2].hasEnoughQuestions, false);
  assert.equal(output.predominant?.id, "second");
  assert.deepEqual(output.secondaries.map((p) => p.id), ["first"]);

  const limitedOnly = evaluateAnswers({ q1: "a1" }, questions, [patterns[0]]);
  assert.equal(limitedOnly.predominant, null);
  assert.deepEqual(limitedOnly.secondaries, []);
});

test("weights sum and percentages use the sum of question maxima", () => {
  const output = evaluateAnswers({ q1: "a1", q2: "b1" }, questions, patterns);
  const first = output.results.find((p) => p.id === "first")!;
  assert.equal(first.raw, 0.75);
  assert.equal(first.max, 2);
  assert.equal(first.normalized, 37.5);
  assert.equal(first.relative, 30);
  assert.equal(first.hasEnoughQuestions, true);
  assert.equal(output.totalRawSum, 2.5);
  assert.equal(output.isComplete, true);
});

test("no weighted answers gives no predominant or secondaries", () => {
  const cases: UserAnswers[] = [{}, { q1: "a3", q2: "b3" }];
  for (const answers of cases) {
    const output = evaluateAnswers(answers, questions, patterns);
    assert.equal(output.predominant, null);
    assert.deepEqual(output.secondaries, []);
    assert.equal(output.totalRawSum, 0);
    assert.ok(output.results.every((p) => p.normalized === 0 && p.relative === 0));
  }
});

test("repeated question IDs do not count as different weighted questions", () => {
  const output = evaluateAnswers({ q1: "a1" }, [questions[0], questions[0]], patterns);
  assert.ok(output.results.every((p) => !p.hasEnoughQuestions));
  assert.equal(output.predominant, null);
  assert.deepEqual(output.secondaries, []);
});

test("patterns with no positive weights stay in the results without eligibility", () => {
  const output = evaluateAnswers({}, questions, [
    ...patterns,
    { id: "absent", name: "Absent", definition: "Absent" },
  ]);
  const absent = output.results.find((p) => p.id === "absent")!;
  assert.equal(absent.hasEnoughQuestions, false);
  assert.equal(absent.normalized, 0);
});
