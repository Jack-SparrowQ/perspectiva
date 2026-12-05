import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const tableNames = ["scenarios", "questions", "answers", "answer_weights"];

// Tokenize before parsing: quoted punctuation and SQL comments are not delimiters.
function tokenize(sql) {
  const tokens = [];
  let i = 0;
  while (i < sql.length) {
    if (/\s/.test(sql[i])) {
      i++;
    } else if (sql.startsWith("--", i)) {
      while (i < sql.length && sql[i] !== "\n") i++;
    } else if (sql[i] === "'") {
      let value = "";
      let closed = false;
      i++;
      while (i < sql.length) {
        if (sql[i] !== "'") {
          value += sql[i++];
        } else if (sql[i + 1] === "'") {
          value += "'";
          i += 2;
        } else {
          i++;
          closed = true;
          break;
        }
      }
      if (!closed) throw new Error("Unterminated SQL string");
      tokens.push({ kind: "literal", value });
    } else {
      const number = sql.slice(i).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);
      const word = sql.slice(i).match(/^[a-zA-Z_][a-zA-Z_0-9]*/);
      if (number) {
        const value = Number(number[0]);
        if (!Number.isFinite(value)) throw new Error("Non-finite SQL number");
        tokens.push({ kind: "literal", value });
        i += number[0].length;
      } else if (word) {
        tokens.push({ kind: "word", value: word[0] });
        i += word[0].length;
      } else {
        tokens.push({ kind: "symbol", value: sql[i++] });
      }
    }
  }
  return tokens;
}

function isWord(token, word) {
  return token?.kind === "word" && token.value.toUpperCase() === word;
}

function parseTables(sql) {
  const tables = Object.fromEntries(tableNames.map((name) => [name, []]));
  const tokens = tokenize(sql);
  let i = 0;
  while (i < tokens.length) {
    // Only INSERT INTO the four seed tables is content; ignore other statements.
    const end = tokens.findIndex((token, index) =>
      index >= i && token.kind === "symbol" && token.value === ";",
    );
    const statement = tokens.slice(i, end === -1 ? tokens.length : end);
    i = end === -1 ? tokens.length : end + 1;
    const table = statement[2]?.value?.toLowerCase?.();
    if (!isWord(statement[0], "INSERT") || !isWord(statement[1], "INTO") ||
        !tableNames.includes(table)) continue;

    let position = 3;
    const expect = (value) => {
      const token = statement[position++];
      if (!token || (token.kind === "literal") || token.value.toUpperCase() !== value) {
        throw new Error(`${table}: expected ${value}`);
      }
    };
    expect("(");
    const columns = [];
    do {
      if (columns.length) expect(",");
      const column = statement[position++];
      if (column?.kind !== "word") throw new Error(`${table}: expected column name`);
      columns.push(column.value.toLowerCase());
    } while (statement[position]?.value === ",");
    expect(")");
    expect("VALUES");

    while (statement[position]?.value === "(") {
      expect("(");
      const values = [];
      do {
        if (values.length) expect(",");
        const token = statement[position++];
        if (token?.kind === "literal") values.push(token.value);
        else if (isWord(token, "TRUE")) values.push(true);
        else if (isWord(token, "FALSE")) values.push(false);
        else if (isWord(token, "NULL")) values.push(null);
        else throw new Error(`${table}: expected a literal value`);
      } while (statement[position]?.value === ",");
      expect(")");
      if (values.length !== columns.length) {
        throw new Error(`${table}: expected ${columns.length} values, got ${values.length}`);
      }
      tables[table].push(Object.fromEntries(columns.map((column, index) => [column, values[index]])));
      if (statement[position]?.value !== ",") break;
      expect(",");
    }
    expect("ON");
    expect("CONFLICT");
  }
  for (const name of tableNames) {
    if (!tables[name].length) throw new Error(`${name}: table is missing or empty`);
  }
  return tables;
}

export function exportScenarios(sql) {
  const tables = parseTables(sql);
  const byOrder = (a, b) => a.order - b.order;
  const scenarios = new Map(tables.scenarios.map((row) => [row.id, {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    imgUrl: row.img_url,
    order: row.display_order,
    questions: [],
  }]));
  const questions = new Map();
  for (const row of tables.questions) {
    const scenario = scenarios.get(row.scenario_id);
    if (!scenario) throw new Error(`Question ${row.id}: missing scenario ${row.scenario_id}`);
    const question = {
      id: row.id,
      text: row.text,
      type: row.type,
      order: row.display_order,
      required: row.required,
      answers: [],
    };
    questions.set(row.id, question);
    scenario.questions.push(question);
  }
  const answers = new Map();
  for (const row of tables.answers) {
    const question = questions.get(row.question_id);
    if (!question) throw new Error(`Answer ${row.id}: missing question ${row.question_id}`);
    const answer = { id: row.id, text: row.text, order: row.display_order, weights: {} };
    answers.set(row.id, answer);
    question.answers.push(answer);
  }
  for (const row of tables.answer_weights) {
    const answer = answers.get(row.answer_id);
    if (!answer) throw new Error(`Weight: missing answer ${row.answer_id}`);
    Object.defineProperty(answer.weights, String(row.pattern_id), {
      value: row.weight, enumerable: true, configurable: true, writable: true,
    });
  }
  for (const question of questions.values()) {
    if (question.answers.length < 2) {
      throw new Error(`Question ${question.id}: fewer than 2 answers`);
    }
    question.answers.sort(byOrder);
  }
  for (const scenario of scenarios.values()) scenario.questions.sort(byOrder);

  return {
    scenarios: tables.scenarios
      .filter((row) => row.active === true)
      .map((row) => scenarios.get(row.id))
      .sort(byOrder),
    counts: Object.fromEntries(tableNames.map((name) => [name, tables[name].length])),
  };
}

async function main() {
  const source = new URL("../apps/api/src/main/resources/data.sql", import.meta.url);
  const destination = new URL("../apps/web/public/data/scenarios.json", import.meta.url);
  const { scenarios, counts } = exportScenarios(await readFile(source, "utf8"));
  await mkdir(new URL(".", destination), { recursive: true });
  await writeFile(destination, `${JSON.stringify(scenarios, null, 2)}\n`, "utf8");
  console.log(`Exported ${counts.scenarios} scenarios, ${counts.questions} questions, ${counts.answers} answers, ${counts.answer_weights} weights.`);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  main().catch((error) => {
    console.error(`Scenario export failed: ${error.message}`);
    process.exitCode = 1;
  });
}
