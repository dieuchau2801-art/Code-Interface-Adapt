// Weighted career group matching: skills 60%, interests 25%, personality 15%

import {
  CAREER_BENCHMARKS,
  CareerGroupId,
  CareerBenchmark,
  SkillId,
  SKILL_META,
} from "./benchmark-data.js";
import type { ScoredSkill, UserData } from "./scoring-rubric.js";

export interface MatchResult {
  groupId: CareerGroupId;
  benchmark: CareerBenchmark;
  matchScore: number;
  matchStrength: string;
  skillGaps: Array<{ skill: string; currentLevel: number; requiredLevel: number; gap: number }>;
  fitReasons: string[];
}

export function matchCareers(ud: UserData, scoredSkills: ScoredSkill[]): {
  best_fit: MatchResult;
  expansion: MatchResult;
  challenge: MatchResult;
} {
  const skillMap = new Map<SkillId, number>();
  for (const s of scoredSkills) skillMap.set(s.skillId, s.score);

  const allScores = Object.entries(CAREER_BENCHMARKS).map(([id, bench]) => {
    const score = computeGroupScore(ud, bench, skillMap);
    return { id: id as CareerGroupId, bench, score };
  });

  // Sort descending
  allScores.sort((a, b) => b.score - a.score);

  const buildResult = (idx: number): MatchResult => {
    const { id, bench, score } = allScores[idx];
    return {
      groupId: id,
      benchmark: bench,
      matchScore: score,
      matchStrength: matchStrengthLabel(score),
      skillGaps: buildSkillGaps(bench, skillMap),
      fitReasons: buildFitReasons(ud, bench, skillMap),
    };
  };

  // best_fit = highest scoring
  const best_fit = buildResult(0);

  // expansion = high interest, different from best_fit — pick 2nd that has >1 interest match
  let expansionIdx = 1;
  for (let i = 1; i < allScores.length; i++) {
    const interestScore = computeInterestScore(ud.interests, allScores[i].bench);
    if (interestScore > 0.15 && allScores[i].id !== allScores[0].id) {
      expansionIdx = i;
      break;
    }
  }
  const expansion = buildResult(expansionIdx);

  // challenge = highest market growth potential regardless of current skills
  // Pick the one with "Rất cao" demand or high growth that isn't already best_fit
  let challengeIdx = allScores.length - 1;
  const growthPriority: CareerGroupId[] = ["cong_nghe_thong_tin", "y_te_suc_khoe", "ky_thuat_cong_nghe", "kinh_doanh_marketing"];
  for (const gid of growthPriority) {
    const idx = allScores.findIndex(s => s.id === gid && s.id !== allScores[0].id && s.id !== allScores[expansionIdx].id);
    if (idx !== -1) { challengeIdx = idx; break; }
  }
  const challenge = buildResult(challengeIdx);

  return { best_fit, expansion, challenge };
}

function computeGroupScore(ud: UserData, bench: CareerBenchmark, skillMap: Map<SkillId, number>): number {
  // Skills: 60%
  const skillScore = computeSkillScore(bench, skillMap);

  // Interests: 25%
  const interestScore = computeInterestScore(ud.interests, bench);

  // Personality/Holland: 15%
  const personalityScore = computePersonalityScore(ud, bench);

  let total = skillScore * 0.60 + interestScore * 100 * 0.25 + personalityScore * 100 * 0.15;

  // If user lacks multiple core specialized skills for this group, reduce match_strength
  const coreSpecializedGaps = computeCoreSpecializedGaps(bench, skillMap);
  if (coreSpecializedGaps > 3) total = Math.max(total - 15, 10);
  else if (coreSpecializedGaps > 1) total = Math.max(total - 8, 10);

  return Math.round(Math.min(Math.max(total, 10), 98));
}

function computeSkillScore(bench: CareerBenchmark, skillMap: Map<SkillId, number>): number {
  const required = Object.entries(bench.requiredSkills) as [SkillId, number][];
  if (required.length === 0) return 50;

  let totalRatio = 0;
  for (const [sid, req] of required) {
    const have = skillMap.get(sid) ?? 0;
    totalRatio += Math.min(have / req, 1.2); // slight bonus for exceeding
  }
  return Math.round((totalRatio / required.length) * 100);
}

function computeInterestScore(interests: string[], bench: CareerBenchmark): number {
  if (interests.length === 0) return 0.2;
  const matches = interests.filter(i =>
    bench.interestKeywords.some(kw => i.toLowerCase().includes(kw.toLowerCase()) || kw.toLowerCase().includes(i.toLowerCase()))
  ).length;
  return Math.min(matches / bench.interestKeywords.length + matches * 0.1, 1);
}

function computePersonalityScore(ud: UserData, bench: CareerBenchmark): number {
  const hollandCode = ud.personalityProfile?.hollandCode ?? [];
  if (hollandCode.length === 0) return 0.5;
  const matches = hollandCode.filter(h => bench.hollandFit.includes(h)).length;
  return Math.min(0.3 + (matches / bench.hollandFit.length) * 0.7, 1);
}

function computeCoreSpecializedGaps(bench: CareerBenchmark, skillMap: Map<SkillId, number>): number {
  return Object.entries(bench.requiredSkills)
    .filter(([sid]) => SKILL_META[sid as SkillId]?.category === "specialized")
    .filter(([sid, req]) => (skillMap.get(sid as SkillId) ?? 0) < (req as number) * 0.5)
    .length;
}

function buildSkillGaps(bench: CareerBenchmark, skillMap: Map<SkillId, number>) {
  return Object.entries(bench.requiredSkills)
    .map(([sid, req]) => {
      const have = skillMap.get(sid as SkillId) ?? 0;
      return {
        skill: SKILL_META[sid as SkillId]?.name ?? sid,
        currentLevel: have,
        requiredLevel: req as number,
        gap: Math.max((req as number) - have, 0),
      };
    })
    .filter(g => g.gap > 10)
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 6);
}

function buildFitReasons(ud: UserData, bench: CareerBenchmark, skillMap: Map<SkillId, number>): string[] {
  const reasons: string[] = [];

  const interestMatches = ud.interests.filter(i =>
    bench.interestKeywords.some(kw => i.toLowerCase().includes(kw.toLowerCase()))
  );
  if (interestMatches.length > 0) {
    reasons.push(`Sở thích của bạn về ${interestMatches[0]} phù hợp với nhóm ngành này`);
  }

  const hollandCode = ud.personalityProfile?.hollandCode ?? [];
  const hollandMatches = hollandCode.filter(h => bench.hollandFit.includes(h));
  if (hollandMatches.length > 0) {
    reasons.push(`Phong cách làm việc của bạn phù hợp với đặc thù nghề nghiệp nhóm này`);
  }

  const workValues = ud.personalityProfile?.workValue ?? [];
  if (workValues.includes("Thu nhập cao") && bench.marketData.demandLevel === "Rất cao") {
    reasons.push(`Nhóm ngành có mức lương cạnh tranh và nhu cầu tuyển dụng rất cao`);
  }
  if (workValues.includes("Sáng tạo tự do") && bench.hollandFit.includes("A")) {
    reasons.push(`Môi trường này khuyến khích sự sáng tạo và tự do biểu đạt`);
  }
  if (workValues.includes("Ổn định & an toàn") && bench.hollandFit.includes("C")) {
    reasons.push(`Lĩnh vực này có lộ trình nghề nghiệp rõ ràng và ổn định`);
  }

  const strongSkills = Object.entries(bench.requiredSkills)
    .filter(([sid]) => (skillMap.get(sid as SkillId) ?? 0) >= (bench.requiredSkills[sid as SkillId] ?? 0) * 0.8)
    .map(([sid]) => SKILL_META[sid as SkillId]?.name ?? sid)
    .slice(0, 2);

  if (strongSkills.length > 0) {
    reasons.push(`Bạn đã có nền tảng tốt về: ${strongSkills.join(", ")}`);
  }

  if (reasons.length < 2) {
    reasons.push(`Lĩnh vực ${bench.groupName} có tiềm năng phát triển lớn tại Hà Nội`);
  }

  return reasons.slice(0, 4);
}

function matchStrengthLabel(score: number): string {
  if (score >= 80) return "Rất phù hợp";
  if (score >= 65) return "Phù hợp tốt";
  if (score >= 50) return "Phù hợp khá";
  if (score >= 35) return "Đáng cân nhắc, cần phát triển thêm";
  return "Cần đầu tư nhiều hơn";
}
