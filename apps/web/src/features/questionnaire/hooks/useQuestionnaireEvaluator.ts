import { useMemo } from "react";
import { patterns as PATTERNS } from "@/data/patterns";
import type { UserAnswers } from "@/types/userAnswers";
import type { EvaluationOutput } from "@/types/evaluationOutput";
import type { Question } from "@/types/question";
import { evaluateAnswers } from "../evaluateAnswers";

export const useQuestionnaireEvaluator = (
  userAnswers: UserAnswers,
  questions: Question[],
): EvaluationOutput =>
  useMemo(
    () => evaluateAnswers(userAnswers, questions, PATTERNS),
    [userAnswers, questions],
  );

export default useQuestionnaireEvaluator;
