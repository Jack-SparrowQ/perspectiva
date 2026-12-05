import { test } from "node:test";
import assert from "node:assert/strict";
import { exportScenarios } from "./export-scenarios.mjs";

const blocks = {
  scenarios: `INSERT INTO scenarios (id, title, description, category, img_url, display_order, active)
VALUES
(1, 'A comma, a semicolon; and ''quotes'' -- in text', 'Context', 'ESCUELA', NULL, 2, true),
-- A comment between rows, with a quote ' and a semicolon;
(2, 'First', 'Other context', 'TRABAJO', '/image.jpg', 1, TRUE),
(3, 'Inactive', 'Hidden', 'ESCUELA', NULL, 0, false)
ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title;`,
  questions: `INSERT INTO questions (id, text, type, display_order, required, scenario_id)
VALUES
(1, 'Second question', 'THOUGHT', 2, true, 1),
(2, 'First question', 'EMOTION', 1, false, 1),
(3, 'Other question', 'REACTION', 1, true, 2)
ON CONFLICT (id) DO UPDATE SET text = EXCLUDED.text;`,
  answers: `INSERT INTO answers (id, text, display_order, question_id)
VALUES
(1, 'Second answer', 2, 1), (2, 'First answer', 1, 1),
(3, 'Third', 1, 2), (4, 'Fourth', 2, 2),
(5, 'Fifth', 1, 3), (6, 'Sixth', 2, 3)
ON CONFLICT (id) DO UPDATE SET text = EXCLUDED.text;`,
  answer_weights: `INSERT INTO answer_weights (answer_id, pattern_id, weight)
VALUES (1, '7', 0.75), (5, '10', 1.0)
ON CONFLICT (answer_id, pattern_id) DO UPDATE SET weight = EXCLUDED.weight;`,
};
const fixture = Object.values(blocks).join("\n");

test("export matches the DTO shape, filters active scenarios and orders nested content", () => {
  const { scenarios, counts } = exportScenarios(fixture);
  assert.deepEqual(counts, { scenarios: 3, questions: 3, answers: 6, answer_weights: 2 });
  assert.deepEqual(scenarios.map((scenario) => scenario.id), [2, 1]);
  assert.deepEqual(scenarios[1], {
    id: 1,
    title: "A comma, a semicolon; and 'quotes' -- in text",
    description: "Context",
    category: "ESCUELA",
    imgUrl: null,
    order: 2,
    questions: [
      {
        id: 2, text: "First question", type: "EMOTION", order: 1, required: false,
        answers: [
          { id: 3, text: "Third", order: 1, weights: {} },
          { id: 4, text: "Fourth", order: 2, weights: {} },
        ],
      },
      {
        id: 1, text: "Second question", type: "THOUGHT", order: 2, required: true,
        answers: [
          { id: 2, text: "First answer", order: 1, weights: {} },
          { id: 1, text: "Second answer", order: 2, weights: { "7": 0.75 } },
        ],
      },
    ],
  });
});

test("missing or empty tables fail with the table name", () => {
  for (const [table, block] of Object.entries(blocks)) {
    assert.throws(() => exportScenarios(fixture.replace(block, "")), new RegExp(`${table}: table is missing or empty`));
    const empty = block.replace(/VALUES[\s\S]*ON CONFLICT/, "VALUES ON CONFLICT");
    assert.throws(() => exportScenarios(fixture.replace(block, empty)), new RegExp(`${table}: table is missing or empty`));
  }
});

test("orphan questions, answers and weights fail clearly", () => {
  assert.throws(() => exportScenarios(fixture.replace("2, true, 1)", "2, true, 99)")), /Question 1: missing scenario 99/);
  assert.throws(() => exportScenarios(fixture.replace("'Second answer', 2, 1", "'Second answer', 2, 99")), /Answer 1: missing question 99/);
  assert.throws(() => exportScenarios(fixture.replace("(1, '7', 0.75)", "(99, '7', 0.75)")), /Weight: missing answer 99/);
});

test("questions need at least two answers, including in inactive scenarios", () => {
  assert.throws(() => exportScenarios(fixture.replace("(6, 'Sixth', 2, 3)", "(6, 'Sixth', 2, 2)")), /Question 3: fewer than 2 answers/);
  const inactive = fixture.replace("1, TRUE)", "1, false)");
  assert.throws(() => exportScenarios(inactive.replace("(6, 'Sixth', 2, 3)", "(6, 'Sixth', 2, 2)")), /Question 3: fewer than 2 answers/);
});

test("other INSERT tables are ignored and malformed seed values fail", () => {
  const other = "INSERT INTO unrelated (id, value) VALUES (1, 'ignored; text') ON CONFLICT (id) DO NOTHING;";
  assert.deepEqual(exportScenarios(`${other}\n${fixture}`), exportScenarios(fixture));
  assert.throws(() => exportScenarios(fixture.replace("(1, '7', 0.75)", "(1, '7', unknown)")), /answer_weights: expected a literal value/);
  assert.throws(() => exportScenarios(`${fixture}\n'unclosed`), /Unterminated SQL string/);
});
