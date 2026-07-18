// Main analysis pipeline entry point: orchestrates scoring → matching → advice

import { scoreSkills } from "./scoring-rubric.js";
import type { UserData } from "./scoring-rubric.js";
import { matchCareers } from "./career-matcher.js";
import { generateImprovementPlan, generateSummary } from "./advice-generator.js";

export interface FormattedGroup {
  groupName: string;
  matchScore: number;
  matchStrength: string;
  specificRoles: string[];
  fitReasons: string[];
  marketData: Record<string, unknown>;
  skillGaps: Array<{ skill: string; currentLevel: number; requiredLevel: number; gap: number }>;
}

export interface AnalysisOutput {
  best_fit: FormattedGroup;
  expansion: FormattedGroup;
  challenge: FormattedGroup;
  skillScores: Array<{
    skillId: string;
    skillName: string;
    score: number;
    level: string;
    category: string;
  }>;
  improvementPlan: Array<{
    priority: number;
    skill: string;
    method: string;
    timeEstimate: string;
    resources: string[];
  }>;
  summary: string;
}

export async function runAnalysisPipeline(ud: UserData): Promise<AnalysisOutput> {
  const scoredSkills = scoreSkills(ud);
  const { best_fit, expansion, challenge } = matchCareers(ud, scoredSkills);
  const improvementPlan = generateImprovementPlan(best_fit.skillGaps, scoredSkills, best_fit.benchmark.groupName);
  const summary = generateSummary({ name: ud.name, age: ud.age }, best_fit.benchmark.groupName);

  const formatGroup = (g: typeof best_fit): FormattedGroup => ({
    groupName: g.benchmark.groupName,
    matchScore: g.matchScore,
    matchStrength: g.matchStrength,
    specificRoles: g.benchmark.specificRoles,
    fitReasons: g.fitReasons,
    marketData: g.benchmark.marketData as unknown as Record<string, unknown>,
    skillGaps: g.skillGaps,
  });

  return {
    best_fit: formatGroup(best_fit),
    expansion: formatGroup(expansion),
    challenge: formatGroup(challenge),
    skillScores: scoredSkills.map(s => ({
      skillId: s.skillId,
      skillName: s.skillName,
      score: s.score,
      level: s.level,
      category: s.category,
    })),
    improvementPlan,
    summary,
  };
}
