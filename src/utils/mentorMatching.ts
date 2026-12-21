import { SKILL_RELATIONS } from '../data/demoSkills';
import type {
  Company,
  Faculty,
  IndustryMentor,
  MentorMatchResult,
  Project,
} from '../types/domain';

function computeExpertiseOverlap(
  expertise: { skillName: string; proficiency: number }[],
  project: Project
): { score: number; matchedSkills: string[] } {
  let weighted = 0;
  let totalWeight = 0;
  const matchedSkills: string[] = [];
  const expMap = new Map(expertise.map((e) => [e.skillName.toLowerCase(), e.proficiency]));

  for (const req of project.requiredSkills) {
    totalWeight += req.weight;
    const direct = expMap.get(req.skillName.toLowerCase());
    if (direct !== undefined) {
      const sat = Math.min(1, direct / Math.max(req.requiredProficiency, 60));
      weighted += req.weight * sat;
      matchedSkills.push(req.skillName);
      continue;
    }

    const rel = SKILL_RELATIONS[req.skillName];
    if (rel && rel.related.some((r) => (expMap.get(r.toLowerCase()) ?? 0) >= 60)) {
      weighted += req.weight * 0.4;
    }
  }

  const score = totalWeight > 0 ? Math.round((weighted / totalWeight) * 100) : 0;
  return { score, matchedSkills };
}

export function matchFacultyToProject(
  facultyList: Faculty[],
  project: Project
): MentorMatchResult[] {
  return facultyList
    .map((fac) => {
      const { score, matchedSkills } = computeExpertiseOverlap(fac.expertise, project);
      return {
        id: fac.id,
        kind: 'Faculty' as const,
        name: fac.name,
        subtitle: `${fac.department} · ${fac.institution}`,
        availability: fac.availability,
        experienceYears: fac.experienceYears,
        compatibilityScore: score,
        matchedSkills,
        explanation:
          matchedSkills.length > 0
            ? `Direct expertise overlap in ${matchedSkills.join(', ')} (${fac.experienceYears} yrs experience).`
            : `Adjacent research background in ${fac.researchInterests[0] ?? fac.department}.`,
      };
    })
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore);
}

export function matchIndustryMentorsToProject(
  mentors: IndustryMentor[],
  companies: Company[],
  project: Project
): MentorMatchResult[] {
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  return mentors
    .map((m) => {
      const { score, matchedSkills } = computeExpertiseOverlap(m.expertise, project);
      const companyName = companyMap.get(m.companyId) ?? 'Partner Company';
      const sameCompanyBonus = m.companyId === project.companyId ? 10 : 0;
      const finalScore = Math.min(100, score + sameCompanyBonus);

      return {
        id: m.id,
        kind: 'Industry Mentor' as const,
        name: m.name,
        subtitle: `${m.title} · ${companyName}`,
        availability: m.availability,
        experienceYears: m.experienceYears,
        compatibilityScore: finalScore,
        matchedSkills,
        explanation:
          m.companyId === project.companyId
            ? `Sponsor company lead with applied expertise in ${matchedSkills.join(', ') || 'domain delivery'}.`
            : `Cross-industry practitioner covering ${matchedSkills.join(', ') || 'system architecture'}.`,
      };
    })
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore);
}
