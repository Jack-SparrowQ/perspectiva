import type { ScenarioContext } from "./scenarioContext";

export type OptionWeights = Partial<Record<string, number>>;

export interface Option {
  id: string;
  label: string;
  weights: OptionWeights;
}

export interface Question {
  id: string;
  title: string;
  options: Option[];
  scenarioContext: ScenarioContext;
}
