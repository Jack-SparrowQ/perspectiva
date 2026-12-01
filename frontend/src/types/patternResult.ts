import type { PatternCognitive } from "./patternCognitive";

export interface PatternResult extends PatternCognitive {
  hasEnoughQuestions: boolean;
  raw: number;
  max: number;
  normalized: number;
  relative: number;
}
