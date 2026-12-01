import type { UserAnswers } from "../../types/userAnswers";
import type { EvaluationOutput } from "../../types/envaluationOutput";
import type { PatternResult } from "../../types/patternResult";
import type { PatternCognitive } from "../../types/patternCognitive";
import type { Question } from "../../types/question";

export const MIN_WEIGHTED_QUESTIONS = 2;

export function evaluateAnswers(
  answers: UserAnswers,
  questions: Question[],
  patterns: PatternCognitive[],
): EvaluationOutput {
  const weightedQuestions = new Map<string, Set<string>>();

  // 1. Inicializar mapa de máximos posibles por patrón
  const maxScores: Record<string, number> = patterns.reduce(
    (acc, p) => {
      acc[p.id] = 0;
      return acc;
    },
    {} as Record<string, number>,
  );

  // Calcular máximo alcanzable dinámicamente
  patterns.forEach((pattern) => {
    questions.forEach((q) => {
      let maxWeightInQ = 0;

      q.options.forEach((opt) => {
        const weight = opt.weights[pattern.id] ?? 0;

        if (weight > maxWeightInQ) maxWeightInQ = weight;
      });
      maxScores[pattern.id] += maxWeightInQ;
      if (maxWeightInQ > 0) {
        const ids = weightedQuestions.get(pattern.id) ?? new Set<string>();
        ids.add(q.id);
        weightedQuestions.set(pattern.id, ids);
      }
    });
  });

  // 2. Inicializar y calcular puntaje bruto (S_p) del usuario
  const rawScores: Record<string, number> = patterns.reduce(
    (acc, p) => {
      acc[p.id] = 0;
      return acc;
    },
    {} as Record<string, number>,
  );

  Object.entries(answers).forEach(([questionId, optionId]) => {
    const question = questions.find((q) => q.id === questionId);

    const option = question?.options.find((opt) => opt.id === optionId);

    if (!option?.weights) return;

    Object.entries(option.weights).forEach(([patternId, weight]) => {
      if (weight === undefined) return;

      rawScores[patternId] = (rawScores[patternId] ?? 0) + weight;
    });
  });

  const totalRawSum = Object.values(rawScores).reduce(
    (acc, curr) => acc + curr,
    0,
  );

  // 3. Normalizar y estructurar resultados
  const patternResults: PatternResult[] = patterns.map((pattern) => {
    const raw = rawScores[pattern.id] || 0;
    const max = maxScores[pattern.id] || 1;
    const normalized = (raw / max) * 100;
    const relative = totalRawSum > 0 ? (raw / totalRawSum) * 100 : 0;

    return {
      ...pattern,
      hasEnoughQuestions:
        (weightedQuestions.get(pattern.id)?.size ?? 0) >= MIN_WEIGHTED_QUESTIONS,
      raw,
      max,
      normalized: Number(normalized.toFixed(1)),
      relative: Number(relative.toFixed(1)),
    };
  });

  const sortedResults = [...patternResults].sort(
    (a, b) =>
      Number(b.hasEnoughQuestions) - Number(a.hasEnoughQuestions) ||
      b.normalized - a.normalized,
  );

  const predominant =
    sortedResults[0]?.hasEnoughQuestions && sortedResults[0].normalized > 0
      ? sortedResults[0]
      : null;
  const secondaries = sortedResults
    .slice(1)
    .filter((p) => p.hasEnoughQuestions && p.normalized >= 30);

  return {
    totalRawSum,
    results: sortedResults,
    predominant,
    secondaries,
    isComplete: Object.keys(answers).length === questions.length,
  };
}
