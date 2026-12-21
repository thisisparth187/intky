import { SKILL_RELATIONS } from '../data/demoSkills';
import type { DifficultyBreakdown, DifficultyTier, Project, Student } from '../types/domain';

/**
 * Deterministic project-level difficulty calculation.
 * Independent of the individual viewing student.
 * Formula:
 * Difficulty = 0.30 * Scarcity + 0.30 * Complexity + 0.20 * Dependencies + 0.20 * Team Feasibility
 */
export function calculateProjectDifficulty(
  project: Project,
  studentPool: Student[]
): DifficultyBreakdown {
  const poolSize = Math.max(studentPool.length, 1);

  // 1. Skill Scarcity: weighted average of how uncommon each required skill (near target) is in the pool
  let weightedScarcity = 0;
  let totalWeight = 0;

  for (const req of project.requiredSkills) {
    totalWeight += req.weight;
    const readyCount = studentPool.filter((student) =>
      student.skills.some(
        (sk) =>
          sk.skillName.toLowerCase() === req.skillName.toLowerCase() &&
          sk.proficiency >= req.requiredProficiency * 0.85
      )
    ).length;

    const readyRatio = readyCount / poolSize;
    const skillScarcity = Math.min(100, Math.round((1 - readyRatio) * 105));
    weightedScarcity += req.weight * skillScarcity;
  }

  const scarcityScore =
    totalWeight > 0 ? Math.round(weightedScarcity / totalWeight) : 50;

  // 2. Technical Complexity: combines intrinsic project complexity & weighted required proficiency
  const avgRequiredProf =
    totalWeight > 0
      ? project.requiredSkills.reduce((acc, r) => acc + r.requiredProficiency * r.weight, 0) /
        totalWeight
      : 70;
  const complexityScore = Math.round(
    0.6 * project.baseTechnicalComplexity + 0.4 * avgRequiredProf
  );

  // 3. Dependency Complexity: breadth of skills + prerequisite depth in SKILL_RELATIONS
  const mappedDependencies = project.requiredSkills.filter(
    (r) => Boolean(SKILL_RELATIONS[r.skillName])
  ).length;
  const skillCount = project.requiredSkills.length;
  const dependencyScore = Math.min(
    100,
    Math.round(35 + skillCount * 6.5 + mappedDependencies * 6)
  );

  // 4. Team Feasibility: how difficult it is to cover all must-have skills with a 3-5 student team
  let uncoveredMustHaves = 0;
  let singlePointSkills = 0;
  const mustHaves = project.requiredSkills.filter((r) => r.criticality === 'Must-have');

  for (const req of project.requiredSkills) {
    const specialists = studentPool.filter((s) =>
      s.skills.some(
        (sk) =>
          sk.skillName.toLowerCase() === req.skillName.toLowerCase() &&
          sk.proficiency >= req.requiredProficiency * 0.85
      )
    ).length;
    if (specialists === 0 && req.criticality === 'Must-have') {
      uncoveredMustHaves += 1;
    } else if (specialists <= 2) {
      singlePointSkills += 1;
    }
  }

  const teamFeasibilityScore = Math.min(
    100,
    Math.round(
      32 +
        singlePointSkills * 11 +
        uncoveredMustHaves * 18 +
        (mustHaves.length >= 4 ? 10 : 0)
    )
  );

  const score =
    Math.round(
      (0.3 * scarcityScore +
        0.3 * complexityScore +
        0.2 * dependencyScore +
        0.2 * teamFeasibilityScore) *
        10
    ) / 10;

  const tier: DifficultyTier =
    score >= 70 ? 'High' : score >= 40 ? 'Medium' : 'Low';

  const summary =
    tier === 'High'
      ? 'High difficulty driven by specialized skill scarcity across the student pool and multi-layer technical dependencies.'
      : tier === 'Medium'
        ? 'Moderate difficulty: core skills are well represented, though one or two specialized capabilities benefit from balanced team pairing.'
        : 'Accessible difficulty: required skills are widely available in the student pool with manageable dependency depth.';

  return {
    score,
    tier,
    summary,
    factors: [
      {
        label: 'Skill Scarcity',
        score: scarcityScore,
        weight: 30,
        explanation: `Derived from the ${poolSize}-student demo pool availability at >=85% of each required proficiency.`,
      },
      {
        label: 'Technical Complexity',
        score: complexityScore,
        weight: 30,
        explanation: `Reflects domain architecture depth (${project.baseTechnicalComplexity}/100) and weighted target proficiency (${Math.round(avgRequiredProf)}/100).`,
      },
      {
        label: 'Dependency Complexity',
        score: dependencyScore,
        weight: 20,
        explanation: `${skillCount} distinct skills with ${mappedDependencies} layered prerequisite relationships.`,
      },
      {
        label: 'Team Feasibility',
        score: teamFeasibilityScore,
        weight: 20,
        explanation: `${singlePointSkills} bottleneck skills held by <=2 candidates and ${uncoveredMustHaves} scarce must-have requirements.`,
      },
    ],
  };
}
