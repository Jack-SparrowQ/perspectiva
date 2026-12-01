import { useMemo } from "react";
import { patternsMock as PATTERNS } from "../../data/patterns.mock";
import type { UserAnswers } from "@/types/userAnswers";
import type { EvaluationOutput } from "@/types/envaluationOutput";
import type { Question } from "@/types/question";
import { evaluateAnswers } from "./evaluateAnswers";

export const useQuestionnaireEvaluator = (
  userAnswers: UserAnswers,
  questions: Question[],
): EvaluationOutput =>
  useMemo(
    () => evaluateAnswers(userAnswers, questions, PATTERNS),
    [userAnswers, questions],
  );

export default useQuestionnaireEvaluator;
