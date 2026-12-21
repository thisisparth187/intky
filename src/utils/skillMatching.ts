import { SKILL_RELATIONS } from '../data/demoSkills';
import type {
  Project,
  SkillClassification,
  SkillCompatibilityResult,
  SkillGapItem,
  Student,
} from '../types/domain';

const PARTIAL_SATISFACTION = 0.3;
const MIN_SUPPORTING_PROFICIENCY = 50;

/**
 * Deterministic weighted skill-gap & compatibility analysis.
 * Illustrative prototype formula:
 * Compatibility = 100 * sum(weight * satisfaction) / sum(weights)
 */
export function evaluateStudentProjectCompatibility(
  student: Student,
  project: Project
): SkillCompatibilityResult {
  const studentSkillMap = new Map<string, number>();
  for (const s of student.skills) {
    studentSkillMap.set(s.skillName.toLowerCase(), s.proficiency);
  }

  const counts: Record<SkillClassification, number> = {
    'Direct Match': 0,
    'Proficiency Gap': 0,
    'Partially Available': 0,
    Missing: 0,
  };

  let weightedSum = 0;
  let totalWeight = 0;
  const criticalMissingSkills: string[] = [];

  const skillGaps: SkillGapItem[] = project.requiredSkills.map((req) => {
    const exactProf = studentSkillMap.get(req.skillName.toLowerCase()) ?? null;
    totalWeight += req.weight;

    if (exactProf !== null && exactProf >= req.requiredProficiency) {
      counts['Direct Match'] += 1;
      weightedSum += req.weight * 1.0;
      return {
        skillName: req.skillName,
        requiredProficiency: req.requiredProficiency,
        studentProficiency: exactProf,
        weight: req.weight,
        criticality: req.criticality,
        classification: 'Direct Match',
        satisfaction: 1.0,
        explanation: `Meets target (${exactProf}/100 vs ${req.requiredProficiency}/100 required).`,
      };
    }

    if (exactProf !== null && exactProf > 0) {
      const ratio = exactProf / req.requiredProficiency;
      counts['Proficiency Gap'] += 1;
      weightedSum += req.weight * ratio;
      return {
        skillName: req.skillName,
        requiredProficiency: req.requiredProficiency,
        studentProficiency: exactProf,
        weight: req.weight,
        criticality: req.criticality,
        classification: 'Proficiency Gap',
        satisfaction: ratio,
        explanation: `Current proficiency is ${exactProf}/100 (${req.requiredProficiency - exactProf} points below project target).`,
      };
    }

    // Check explicit relationship mapping for conservative partial credit
    const relation = SKILL_RELATIONS[req.skillName];
    if (relation) {
      const supporting = relation.related.find((relName) => {
        const p = studentSkillMap.get(relName.toLowerCase());
        return p !== undefined && p >= MIN_SUPPORTING_PROFICIENCY;
      });
      if (supporting) {
        const supProf = studentSkillMap.get(supporting.toLowerCase()) ?? 0;
        counts['Partially Available'] += 1;
        weightedSum += req.weight * PARTIAL_SATISFACTION;
        return {
          skillName: req.skillName,
          requiredProficiency: req.requiredProficiency,
          studentProficiency: null,
          weight: req.weight,
          criticality: req.criticality,
          classification: 'Partially Available',
          satisfaction: PARTIAL_SATISFACTION,
          supportingSkillUsed: supporting,
          explanation: `No direct ${req.skillName} listed; ${supporting} (${supProf}/100) provides partial foundational evidence (30% demo credit).`,
        };
      }
    }

    counts.Missing += 1;
    if (req.criticality === 'Must-have' || req.weight >= 15) {
      criticalMissingSkills.push(req.skillName);
    }

    return {
      skillName: req.skillName,
      requiredProficiency: req.requiredProficiency,
      studentProficiency: null,
      weight: req.weight,
      criticality: req.criticality,
      classification: 'Missing',
      satisfaction: 0,
      explanation: `No direct or mapped supporting evidence for ${req.skillName} in profile.`,
    };
  });

  const compatibilityScore =
    totalWeight > 0 ? Math.round((100 * (weightedSum / totalWeight)) * 10) / 10 : 0;

  const { recommendedRole, roleRationale } = deriveRecommendedRole(student, project, skillGaps);
  const improvementActions = deriveImprovementActions(skillGaps);

  return {
    compatibilityScore,
    skillGaps,
    counts,
    criticalMissingSkills,
    recommendedRole,
    roleRationale,
    improvementActions,
  };
}

function deriveRecommendedRole(
  student: Student,
  project: Project,
  gaps: SkillGapItem[]
): { recommendedRole: string; roleRationale: string } {
  const directOrGap = gaps.filter(
    (g) => g.classification === 'Direct Match' || g.classification === 'Proficiency Gap'
  );
  const topNames = directOrGap
    .sort((a, b) => (b.studentProficiency ?? 0) - (a.studentProficiency ?? 0))
    .slice(0, 2)
    .map((g) => g.skillName);

  const hasSkill = (name: string) =>
    student.skills.some((s) => s.skillName.toLowerCase() === name.toLowerCase() && s.proficiency >= 70);

  if (hasSkill('Computer Vision') || hasSkill('OpenCV')) {
    return {
      recommendedRole: 'Computer Vision Contributor',
      roleRationale: `Strong applied vision skills (${topNames.join(', ')}) align directly with image pipeline deliverables.`,
    };
  }
  if (hasSkill('Deep Learning') && hasSkill('Python')) {
    return {
      recommendedRole: 'Applied Deep Learning Engineer',
      roleRationale: `Strong Deep Learning and Python foundations position ${student.name.split(' ')[0]} to lead model training.`,
    };
  }
  if (hasSkill('Python') && (hasSkill('SQL') || hasSkill('Data Analysis'))) {
    return {
      recommendedRole: 'Python / Data Processing Contributor',
      roleRationale: `High proficiency in ${topNames.join(' & ') || 'Python and SQL'} fits dataset curation, preprocessing, and evaluation pipelines.`,
    };
  }
  if (hasSkill('React') || hasSkill('Accessibility UX') || hasSkill('FastAPI')) {
    return {
      recommendedRole: 'Full-Stack & Product Integration Lead',
      roleRationale: `Application engineering strengths (${topNames.join(', ')}) fit dashboarding, API integration, and user workflows.`,
    };
  }
  if (hasSkill('IoT Telemetry') || hasSkill('Embedded C')) {
    return {
      recommendedRole: 'Edge & Telemetry Systems Contributor',
      roleRationale: `Hardware and telemetry skills align with sensor data capture and edge integration for ${project.domain}.`,
    };
  }

  return {
    recommendedRole: topNames.length > 0 ? `${topNames[0]} & Research Support` : 'Exploratory Technical Contributor',
    roleRationale:
      topNames.length > 0
        ? `Best positioned to support ${topNames.join(' and ')} tasks while pairing with domain specialists.`
        : 'Recommended to pair with a complementary team covering core domain skills.',
  };
}

function deriveImprovementActions(gaps: SkillGapItem[]): string[] {
  const actions: string[] = [];

  const missing = gaps
    .filter((g) => g.classification === 'Missing')
    .sort((a, b) => b.weight - a.weight);

  for (const m of missing.slice(0, 2)) {
    actions.push(
      `Build foundational ${m.skillName} experience (target ${m.requiredProficiency}/100, ${m.weight}% project weight).`
    );
  }

  const partial = gaps.filter((g) => g.classification === 'Partially Available');
  for (const p of partial.slice(0, 1)) {
    actions.push(
      `Bridge ${p.supportingSkillUsed} into applied ${p.skillName} workflows to unlock full weight (${p.weight}%).`
    );
  }

  const profGap = gaps
    .filter((g) => g.classification === 'Proficiency Gap')
    .sort((a, b) => b.weight - a.weight);
  for (const pg of profGap.slice(0, 1)) {
    actions.push(
      `Raise ${pg.skillName} from ${pg.studentProficiency} to ${pg.requiredProficiency}+ through an applied mini-project.`
    );
  }

  if (actions.length === 0) {
    actions.push('All required project skills meet or exceed benchmark thresholds.');
  }

  return actions;
}
