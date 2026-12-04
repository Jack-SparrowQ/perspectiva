import { getScenarios } from "@/lib/api";
import type { Question } from "@/types/question";
import { shuffle } from "./shuffle";

export const questionService = {
  async getQuestions(): Promise<Question[]> {
    const scenarios = await getScenarios();

    // Each backend question is one step, shown with its scenario as context
    return shuffle(scenarios).flatMap((scenario) =>
      [...scenario.questions]
        .sort((a, b) => a.order - b.order)
        .map((question) => ({
          id: String(question.id),
          title: question.text,
          options: question.answers.map((answer) => ({
            id: String(answer.id),
            label: answer.text,
            weights: answer.weights,
          })),
          scenarioContext: {
            title: scenario.title,
            description: scenario.description,
            imgUrl: scenario.imgUrl ?? undefined,
          },
        })),
    );
  },
};
