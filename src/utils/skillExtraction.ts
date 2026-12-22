import { SKILL_EXTRACTION_RULES } from '../data/demoSkills';
import type { ProjectSkillRequirement } from '../types/domain';

export interface ExtractedSkillSuggestion extends ProjectSkillRequirement {
  matchedKeywords: string[];
}

/**
 * Transparent demo rule-based skill extraction using local keyword matching.
 * Returns normalized weights summing to 100 so they drop directly into ProjectSkillRequirement[].
 */
export function extractSkillsFromDescription(
  description: string
): ExtractedSkillSuggestion[] {
  const text = description.toLowerCase();
  if (!text.trim()) return [];

  const matched: ExtractedSkillSuggestion[] = [];

  for (const rule of SKILL_EXTRACTION_RULES) {
    const hits = rule.keywords.filter((kw) =>
      new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text)
    );
    if (hits.length > 0) {
      matched.push({
        skillName: rule.skillName,
        requiredProficiency: rule.defaultProficiency,
        weight: rule.defaultWeight,
        criticality: rule.defaultCriticality,
        matchedKeywords: hits,
      });
    }
  }

  if (matched.length === 0) return [];

  // Normalize weights to sum cleanly to 100
  const rawTotal = matched.reduce((acc, item) => acc + item.weight, 0);
  let running = 0;
  return matched.map((item, idx) => {
    if (idx === matched.length - 1) {
      return { ...item, weight: Math.max(5, 100 - running) };
    }
    const normalized = Math.max(5, Math.round((item.weight / rawTotal) * 100));
    running += normalized;
    return { ...item, weight: normalized };
  });
}
