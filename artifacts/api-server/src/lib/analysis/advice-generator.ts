// Rule-based advice and improvement plan generator
// LLM upgrade path: replace generateAdviceText() with Gemini/OpenAI call;
// keep deterministic scores as ground truth inputs.

import type { MatchResult } from "./career-matcher.js";
import type { ScoredSkill } from "./scoring-rubric.js";

export interface ImprovementItem {
  priority: number;
  skill: string;
  method: string;
  timeEstimate: string;
  resources: string[];
}

const SKILL_RESOURCES: Record<string, string[]> = {
  "Lập trình Python": ["Python.org", "Kaggle Learn", "Coursera Python for Everybody"],
  "Lập trình JavaScript/TypeScript": ["MDN Web Docs", "The Odin Project", "freeCodeCamp"],
  "Machine Learning / AI": ["fast.ai", "Google ML Crash Course", "Kaggle"],
  "Data Analysis": ["Pandas Docs", "Mode Analytics", "DataCamp"],
  "SQL & Database": ["SQLZoo", "Mode SQL Tutorial", "W3Schools SQL"],
  "Thiết kế Figma / Adobe XD": ["Figma Community", "UI/UX School", "Google UX Certificate"],
  "Thiết kế đồ họa": ["Adobe Learn", "Canva Design School", "Behance"],
  "SEO / Content Marketing": ["Moz Beginner Guide", "Hubspot Academy", "Ahrefs Blog"],
  "Kế toán / Tài chính": ["Coursera Finance", "ACCA Learning", "CPA Vietnam"],
  "Ngoại ngữ (Tiếng Anh)": ["Duolingo", "IELTS.org", "EnglishClub"],
  "Giao tiếp": ["Toastmasters", "Coursera Communication", "Dale Carnegie"],
  "Lãnh đạo": ["Harvard ManageMentor", "CCL Leadership", "LinkedIn Learning"],
  "Thuyết trình": ["TED Masterclass", "Toastmasters", "Presentation Zen"],
  "An ninh mạng": ["TryHackMe", "HackTheBox", "CompTIA Security+"],
  "Blockchain / Smart Contract": ["Ethereum.org", "Alchemy University", "Buildspace"],
  "Tư vấn bán hàng": ["HubSpot Sales", "Sandler Training", "Sales Hacker"],
  "Quản lý dự án (Agile/Scrum)": ["Scrum.org", "PMI", "Atlassian Agile Coach"],
};

const SKILL_METHODS: Record<string, string> = {
  foundation: "Tham gia khóa học ngắn hạn + thực hành qua project nhỏ",
  specialized: "Học có lộ trình (khóa học chứng chỉ) + thực chiến qua internship/freelance",
};

export function generateImprovementPlan(
  skillGaps: MatchResult["skillGaps"],
  scoredSkills: ScoredSkill[],
  bestFitGroupName: string
): ImprovementItem[] {
  const plan: ImprovementItem[] = [];
  let priority = 1;

  // Top skill gaps from best_fit group
  for (const gap of skillGaps.slice(0, 5)) {
    if (gap.gap < 10) continue;
    const resources = SKILL_RESOURCES[gap.skill] ?? ["Google", "YouTube", "Udemy"];
    const timeEst = gap.gap > 40 ? "4–6 tháng" : gap.gap > 25 ? "2–3 tháng" : "4–6 tuần";
    plan.push({
      priority: priority++,
      skill: gap.skill,
      method: gap.gap > 30
        ? `Bắt đầu từ cơ bản: ${SKILL_METHODS.specialized}`
        : `Nâng cao qua thực hành: ${SKILL_METHODS.foundation}`,
      timeEstimate: timeEst,
      resources,
    });
  }

  // Add English if not already in plan and score is low
  const englishScore = scoredSkills.find(s => s.skillId === "english");
  if (englishScore && englishScore.score < 55 && !plan.some(p => p.skill.toLowerCase().includes("anh"))) {
    plan.push({
      priority: priority++,
      skill: "Ngoại ngữ (Tiếng Anh)",
      method: "Luyện nghe nói hàng ngày + học từ vựng chuyên ngành",
      timeEstimate: "6–12 tháng để đạt IELTS 5.5+",
      resources: SKILL_RESOURCES["Ngoại ngữ (Tiếng Anh)"] ?? [],
    });
  }

  // Add soft skill suggestion
  const commScore = scoredSkills.find(s => s.skillId === "communication");
  if (commScore && commScore.score < 55) {
    plan.push({
      priority: priority++,
      skill: "Giao tiếp & Thuyết trình",
      method: "Tham gia CLB tranh biện hoặc Toastmasters; thực hành hàng tuần",
      timeEstimate: "2–4 tháng",
      resources: ["Toastmasters Hanoi", "Debate Club", "TEDx talks"],
    });
  }

  return plan.slice(0, 6);
}

export function generateSummary(ud: { name: string; age: string }, bestFitName: string): string {
  return `${ud.name} ơi, dựa trên toàn bộ thông tin bạn chia sẻ, mình thấy bạn có tiềm năng rất tốt trong lĩnh vực ${bestFitName}. Lộ trình dưới đây được xây dựng riêng cho bạn — hãy bắt đầu từng bước nhỏ nhé! 💜`;
}
