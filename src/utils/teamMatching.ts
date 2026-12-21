import { evaluateStudentProjectCompatibility } from './skillMatching';
import type {
  Project,
  Student,
  SuggestedTeamMember,
  SuggestedTeamResult,
} from '../types/domain';

/**
 * Deterministic complementary team formation:
 * Uses greedy set-cover with diversity bonus so members bring complementary
 * skills rather than duplicating identical skillsets.
 */
export function suggestTeamForProject(
  project: Project,
  studentPool: Student[],
  preferredSize?: number
): SuggestedTeamResult {
  const targetSize = Math.min(
    Math.max(preferredSize ?? Math.min(4, project.teamSizeMax), 3),
    Math.min(5, studentPool.length)
  );

  const remainingNeed = new Map<string, number>();
  for (const req of project.requiredSkills) {
    remainingNeed.set(req.skillName, req.weight);
  }

  const chosen: SuggestedTeamMember[] = [];
  const usedIds = new Set<string>();

  for (let slot = 0; slot < targetSize; slot += 1) {
    let bestCandidate: {
      student: Student;
      gain: number;
      covered: string[];
      role: string;
      rationale: string;
    } | null = null;

    for (const student of studentPool) {
      if (usedIds.has(student.id)) continue;
      const evalResult = evaluateStudentProjectCompatibility(student, project);

      let marginalGain = 0;
      const newlyCovered: string[] = [];

      for (const gap of evalResult.skillGaps) {
        const currentNeed = remainingNeed.get(gap.skillName) ?? 0;
        if (gap.satisfaction > 0) {
          // Reward covering previously uncovered skills significantly higher than redundant overlap
          const redundancyFactor = currentNeed > 0 ? 1.0 : 0.15;
          marginalGain += gap.weight * gap.satisfaction * redundancyFactor;
          if (gap.classification === 'Direct Match' || gap.classification === 'Proficiency Gap') {
            newlyCovered.push(gap.skillName);
          }
        }
      }

      // Slight tie-breaker for overall compatibility
      marginalGain += evalResult.compatibilityScore * 0.05;

      if (!bestCandidate || marginalGain > bestCandidate.gain) {
        bestCandidate = {
          student,
          gain: marginalGain,
          covered: newlyCovered,
          role: evalResult.recommendedRole,
          rationale: evalResult.roleRationale,
        };
      }
    }

    if (!bestCandidate) break;
    usedIds.add(bestCandidate.student.id);

    // Reduce remaining need for covered skills
    const evalBest = evaluateStudentProjectCompatibility(bestCandidate.student, project);
    for (const gap of evalBest.skillGaps) {
      if (gap.satisfaction >= 0.75) {
        remainingNeed.set(gap.skillName, 0);
      } else if (gap.satisfaction > 0) {
        const prev = remainingNeed.get(gap.skillName) ?? 0;
        remainingNeed.set(gap.skillName, Math.max(0, prev * (1 - gap.satisfaction)));
      }
    }

    chosen.push({
      studentId: bestCandidate.student.id,
      student: bestCandidate.student,
      suggestedRole: bestCandidate.role,
      contributionSummary:
        bestCandidate.covered.length > 0
          ? `Covers ${bestCandidate.covered.join(', ')}. ${bestCandidate.rationale}`
          : bestCandidate.rationale,
      coveredSkills: bestCandidate.covered,
      matchContributionScore: Math.round(evalBest.compatibilityScore),
    });
  }

  const coverage = computeTeamCoverage(project, chosen.map((m) => m.student));

  return {
    projectId: project.id,
    suggestedName: `${project.title.split(' ').slice(0, 2).join(' ')} Squad`,
    members: chosen,
    overallCoveragePercent: coverage.overallCoveragePercent,
    coveredSkillNames: coverage.coveredSkillNames,
    uncoveredSkillNames: coverage.uncoveredSkillNames,
    rationale: `Selected ${chosen.length} complementary students optimizing collective coverage across ${project.requiredSkills.length} project skills without redundant overlap.`,
  };
}

export function computeTeamCoverage(
  project: Project,
  members: Student[]
): {
  overallCoveragePercent: number;
  coveredSkillNames: string[];
  uncoveredSkillNames: string[];
} {
  if (members.length === 0) {
    return {
      overallCoveragePercent: 0,
      coveredSkillNames: [],
      uncoveredSkillNames: project.requiredSkills.map((r) => r.skillName),
    };
  }

  let weightedCovered = 0;
  let totalWeight = 0;
  const coveredSkillNames: string[] = [];
  const uncoveredSkillNames: string[] = [];

  for (const req of project.requiredSkills) {
    totalWeight += req.weight;
    let bestSatisfaction = 0;

    for (const member of members) {
      const result = evaluateStudentProjectCompatibility(member, project);
      const gap = result.skillGaps.find((g) => g.skillName === req.skillName);
      if (gap && gap.satisfaction > bestSatisfaction) {
        bestSatisfaction = gap.satisfaction;
      }
    }

    weightedCovered += req.weight * bestSatisfaction;
    if (bestSatisfaction >= 0.7) {
      coveredSkillNames.push(req.skillName);
    } else {
      uncoveredSkillNames.push(req.skillName);
    }
  }

  const overallCoveragePercent =
    totalWeight > 0 ? Math.round((weightedCovered / totalWeight) * 1000) / 10 : 0;

  return {
    overallCoveragePercent,
    coveredSkillNames,
    uncoveredSkillNames,
  };
}
