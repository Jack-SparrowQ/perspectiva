import { patterns } from "@/data/patterns";
import type { PatternCognitive } from "@/types/patternCognitive";

export const libraryService = {
  getPatterns(): PatternCognitive[] {
    return patterns;
  },
};
