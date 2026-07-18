// Deterministic scoring of skills and user data from interview answers

import type { SkillId } from "./benchmark-data.js";
import { nameToSkillId, SKILL_META } from "./benchmark-data.js";

export interface ScoredSkill {
  skillId: SkillId;
  skillName: string;
  score: number;   // 0–100
  level: string;   // Beginner / Intermediate / Advanced / Expert
  category: "foundation" | "specialized";
}

export interface UserData {
  name: string;
  age: string;
  education: string;
  interests: string[];
  personalityProfile?: {
    mbti?: string;
    hollandCode?: string[];
    bigFive?: Record<string, number>;
    workValue?: string[];
  };
  skills: string[];
  skillVerifications?: Record<string, string>;
  salary: number;
  workStyle: string;
  location?: string;
  workTime?: string;
  experiences?: {
    activities?: Array<{ name: string; role: string; duration: string; achievement: string }>;
    competitions?: Array<{ name: string; field: string; result: string; knowledgeGained?: string }>;
    certifications?: Array<{ name: string; issuer: string; year: string }>;
  };
  goals?: string;
}

// Score per skill based on: self-report + verification answer quality + experience signals
export function scoreSkills(ud: UserData): ScoredSkill[] {
  const scored: ScoredSkill[] = [];

  const hasCompetitions = (ud.experiences?.competitions?.length ?? 0) > 0;
  const hasActivities = (ud.experiences?.activities?.length ?? 0) > 0;
  const hasCertifications = (ud.experiences?.certifications?.length ?? 0) > 0;
  const isHigherEd = ["dai_hoc", "sau_dai_hoc"].includes(ud.education);
  const isVocational = ud.education === "trung_cap_cao_dang";

  const educationBonus = educationScore(ud.education);
  const ageBonus = ageScore(ud.age);

  for (const skillName of ud.skills) {
    const skillId = nameToSkillId(skillName);
    if (!skillId) continue;
    const meta = SKILL_META[skillId];

    // Base score: 50 (self-reported means at least some exposure)
    let score = 50;

    // Verification answer quality
    const verif = ud.skillVerifications?.[skillName] ?? "";
    if (verif.length > 100) score += 20;
    else if (verif.length > 40) score += 12;
    else if (verif.length > 10) score += 6;

    // Education modifier for foundation skills
    if (meta.category === "foundation") {
      score += Math.round(educationBonus * 0.15);
    }

    // Age experience bonus
    score += Math.round(ageBonus * 0.1);

    // Extra credit for relevant experience
    if (hasCompetitions && meta.hollandCodes.some(h => ["E", "I"].includes(h))) score += 8;
    if (hasActivities && meta.category === "foundation") score += 5;
    if (hasCertifications && meta.category === "specialized") score += 10;

    // Higher-ed bonus for specialized skills requiring deep knowledge
    if (isHigherEd && meta.category === "specialized") score += 8;
    if (isVocational && (skillId === "cooking" || skillId === "autocad" || skillId === "electrical_engineering")) score += 10;

    // Cap
    score = Math.min(Math.max(score, 30), 95);

    scored.push({
      skillId,
      skillName: meta.name,
      score,
      level: scoreToLevel(score),
      category: meta.category,
    });
  }

  return scored;
}

function scoreToLevel(score: number): string {
  if (score >= 80) return "Advanced";
  if (score >= 65) return "Intermediate";
  if (score >= 45) return "Beginner";
  return "Beginner";
}

export function educationScore(education: string): number {
  const map: Record<string, number> = {
    thpt: 45,
    trung_cap_cao_dang: 60,
    dai_hoc: 80,
    sau_dai_hoc: 95,
  };
  return map[education] ?? 45;
}

export function ageScore(age: string): number {
  if (age.includes("15")) return 20;
  if (age.includes("18")) return 40;
  if (age.includes("23")) return 60;
  if (age.includes("30")) return 75;
  return 30;
}
