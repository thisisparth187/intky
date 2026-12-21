import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  Info,
  Layers,
  Award,
  Target,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import {
  getApplicationStatusTone,
  getDifficultyTone,
  getSkillClassificationTone,
} from '../../utils/badgeTones';
import { ProgressBar } from '../../components/common/ProgressBar';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectProgressPanel } from '../../components/progress/ProjectProgressPanel';
import { TeamFormationPanel } from '../../components/teams/TeamFormationPanel';
import { useDemo } from '../../context/DemoContext';
import {
  matchFacultyToProject,
  matchIndustryMentorsToProject,
} from '../../utils/mentorMatching';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';
import { evaluateStudentProjectCompatibility } from '../../utils/skillMatching';

export function StudentProjectDetailPage() {
  const { projectId } = useParams();
  const {
    state,
    activeStudent,
    setActiveStudentId,
    applyToProject,
    updateMilestoneStatus,
  } = useDemo();
  const [applicationNote, setApplicationNote] = useState('');

  const project = useMemo(
    () => state.projects.find((p) => p.id === projectId),
    [state.projects, projectId]
  );

  const company = useMemo(
    () => state.companies.find((c) => c.id === project?.companyId),
    [state.companies, project]
  );

  const existingApplication = useMemo(
    () =>
      state.applications.find(
        (a) => a.projectId === project?.id && a.studentId === activeStudent.id
      ),
    [state.applications, project, activeStudent.id]
  );

  const compatibility = useMemo(
    () => (project ? evaluateStudentProjectCompatibility(activeStudent, project) : null),
    [activeStudent, project]
  );

  const difficulty = useMemo(
    () => (project ? calculateProjectDifficulty(project, state.students) : null),
    [project, state.students]
  );

  const facultyMatches = useMemo(
    () => (project ? matchFacultyToProject(state.faculty, project).slice(0, 2) : []),
    [state.faculty, project]
  );

  const industryMatches = useMemo(
    () =>
      project
        ? matchIndustryMentorsToProject(
            state.industryMentors,
            state.companies,
            project
          ).slice(0, 2)
        : [],
    [state.industryMentors, state.companies, project]
  );

  const projectMilestones = useMemo(
    () => state.milestones.filter((m) => m.projectId === project?.id),
    [state.milestones, project]
  );

  if (!project || !compatibility || !difficulty) {
    return (
      <WorkspaceLayout role="student">
        <div className="card-surface rounded-2xl p-10 text-center space-y-3">
          <h1 className="font-display text-xl font-bold text-[#18151C]">
            Project Not Found
          </h1>
          <p className="text-sm text-[#77717D]">
            The requested project ID could not be resolved in the local demo dataset.
          </p>
          <Link
            to="/student/projects"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E96BA8] text-white px-5 py-2 text-xs font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Explore Projects
          </Link>
        </div>
      </WorkspaceLayout>
    );
  }

  return (
    <WorkspaceLayout role="student">
      <div className="space-y-8">
        {/* Top Back Link + Student Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Link
            to="/student/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#77717D] hover:text-[#18151C]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Explore Projects
          </Link>

          <div className="flex items-center gap-2 rounded-full bg-white border border-[#EEE9EF] px-3.5 py-1.5 text-xs">
            <span className="text-[#77717D]">Viewing compatibility as:</span>
            <select
              aria-label="Switch student profile to compare compatibility"
              value={activeStudent.id}
              onChange={(e) => setActiveStudentId(e.target.value)}
              className="font-semibold text-[#18151C] bg-transparent focus:outline-none cursor-pointer"
            >
              {state.students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Project Overview + Apply Card */}
        <section className="card-surface rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="lavender">{project.domain}</Badge>
                <Badge tone="neutral">{project.projectType}</Badge>
                <Badge tone={project.status === 'Active' ? 'pink' : 'success'}>
                  {project.status}
                </Badge>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C]">
                {project.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#77717D]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#18151C]">
                  <Building2 className="w-4 h-4 text-[#D94F96]" />
                  {company?.name ?? 'Partner Organization'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {project.durationLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  Team size: {project.teamSizeMin}–{project.teamSizeMax} students
                </span>
                <span>Target: {project.preferredLevel}</span>
              </div>
            </div>

            {/* Application Box */}
            <div className="lg:w-80 shrink-0 rounded-2xl border border-[#EEE9EF] bg-[#FAF8FA] p-4 space-y-3">
              {existingApplication ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#77717D]">
                      Application Status
                    </span>
                    <Badge tone={getApplicationStatusTone(existingApplication.status)}>
                      Applied · {existingApplication.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#77717D]">
                    Submitted on {existingApplication.appliedAt}. Track progress in{' '}
                    <Link
                      to="/student/applications"
                      className="text-[#D94F96] font-medium hover:underline"
                    >
                      My Applications
                    </Link>
                    .
                  </p>
                </div>
              ) : (
                <>
                  <label
                    htmlFor="apply-note"
                    className="block text-xs font-medium text-[#18151C]"
                  >
                    Optional Interest Note
                  </label>
                  <textarea
                    id="apply-note"
                    rows={2}
                    value={applicationNote}
                    onChange={(e) => setApplicationNote(e.target.value)}
                    placeholder="Highlight relevant coursework or projects..."
                    className="w-full rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs text-[#18151C] focus:border-[#E96BA8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => applyToProject(project.id, applicationNote)}
                    className="w-full rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white py-2.5 px-4 text-sm font-medium pill-shadow transition-colors cursor-pointer"
                  >
                    Apply to Project
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-12 pt-4 border-t border-[#EEE9EF]">
            <div className="md:col-span-7 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#77717D]">
                Problem Statement
              </h2>
              <p className="text-sm text-[#4C4752] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div className="md:col-span-5 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#77717D]">
                Expected Outcomes
              </h2>
              <ul className="space-y-1.5 text-sm text-[#4C4752]">
                {project.expectedOutcomes.map((out) => (
                  <li key={out} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D94F96] mt-0.5 shrink-0" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Project Intelligence: Two Distinct Metrics (Never Combined!) */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Personal Skill Compatibility */}
          <div className="card-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#D94F96]" />
                  <h2 className="font-display text-lg font-semibold text-[#18151C]">
                    Personal Skill Compatibility
                  </h2>
                </div>
                <p className="text-xs text-[#77717D] mt-1">
                  Belongs to <strong className="text-[#18151C]">{activeStudent.name}</strong> — updates when student profile changes.
                </p>
              </div>
              <span className="font-display text-3xl font-bold text-[#D94F96]">
                {compatibility.compatibilityScore}%
              </span>
            </div>

            <ProgressBar value={compatibility.compatibilityScore} tone="pink" />

            <div className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-3.5 text-xs text-[#5B5561] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#D94F96] shrink-0 mt-0.5" />
              <span>
                Illustrative weighted compatibility calculation (not a scientifically validated prediction):{' '}
                <code className="text-[#18151C]">100 × Σ(weight × satisfaction) / Σ(weights)</code>.
              </span>
            </div>

            {compatibility.criticalMissingSkills.length > 0 && (
              <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-semibold text-[#991B1B]">
                    Critical Missing Skills Flagged
                  </p>
                  <p className="text-[#B91C1C] mt-0.5">
                    {compatibility.criticalMissingSkills.join(', ')} — pair with complementary teammates or build baseline proficiency before kickoff.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Project Difficulty (Student-Independent) */}
          <div className="card-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#7E67C8]" />
                  <h2 className="font-display text-lg font-semibold text-[#18151C]">
                    Project Difficulty
                  </h2>
                </div>
                <p className="text-xs text-[#77717D] mt-1">
                  Intrinsic to the project and cohort pool — stays identical across all student viewers.
                </p>
              </div>
              <div className="text-right">
                <span className="font-display text-3xl font-bold text-[#18151C]">
                  {difficulty.score}
                </span>
                <span className="text-xs text-[#77717D]">/100</span>
                <div className="mt-1">
                  <Badge tone={getDifficultyTone(difficulty.tier)}>
                    {difficulty.tier} Difficulty
                  </Badge>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#5B5561] leading-relaxed">{difficulty.summary}</p>

            <div className="space-y-3 pt-1">
              {difficulty.factors.map((factor) => (
                <div key={factor.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#18151C]">
                      {factor.label}{' '}
                      <span className="text-[#77717D] font-normal">({factor.weight}%)</span>
                    </span>
                    <span className="font-semibold text-[#18151C]">{factor.score}/100</span>
                  </div>
                  <ProgressBar value={factor.score} tone="lavender" heightClass="h-1.5" />
                  <p className="text-[11px] text-[#77717D]">{factor.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skill Gap Analysis + Role Recommendation */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 card-surface rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#18151C]">
                  Skill Gap Analysis
                </h2>
                <p className="text-xs text-[#77717D]">
                  Explicit requirement-by-requirement breakdown with conservative 30% credit for mapped supporting skills
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="success">Direct: {compatibility.counts['Direct Match']}</Badge>
                <Badge tone="warning">Gap: {compatibility.counts['Proficiency Gap']}</Badge>
                <Badge tone="lavender">Partial: {compatibility.counts['Partially Available']}</Badge>
                <Badge tone="danger">Missing: {compatibility.counts.Missing}</Badge>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#EEE9EF] text-xs text-[#77717D]">
                    <th className="py-2.5 pr-4 font-medium">Skill (Weight)</th>
                    <th className="py-2.5 px-3 font-medium">Required</th>
                    <th className="py-2.5 px-3 font-medium">Your Level</th>
                    <th className="py-2.5 px-3 font-medium">Classification</th>
                    <th className="py-2.5 pl-3 font-medium">Explanation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEE9EF]">
                  {compatibility.skillGaps.map((gap) => (
                    <tr key={gap.skillName} className="align-top">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#18151C]">{gap.skillName}</p>
                        <p className="text-[11px] text-[#77717D]">
                          {gap.weight}% · {gap.criticality}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-xs font-medium text-[#18151C]">
                        {gap.requiredProficiency}/100
                      </td>
                      <td className="py-3 px-3 text-xs text-[#4C4752]">
                        {gap.studentProficiency !== null
                          ? `${gap.studentProficiency}/100`
                          : '—'}
                      </td>
                      <td className="py-3 px-3">
                        <Badge tone={getSkillClassificationTone(gap.classification)}>
                          {gap.classification}
                        </Badge>
                      </td>
                      <td className="py-3 pl-3 text-xs text-[#77717D] max-w-xs">
                        {gap.explanation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Role Recommendation & Improvement Actions */}
          <div className="lg:col-span-4 space-y-5">
            <div className="card-surface rounded-2xl p-6 space-y-3 bg-gradient-to-br from-[#FDF9FC] to-white">
              <div className="flex items-center gap-2 text-[#D94F96]">
                <Award className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Recommended Role
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#18151C]">
                {compatibility.recommendedRole}
              </h3>
              <p className="text-sm text-[#5B5561] leading-relaxed">
                {compatibility.roleRationale}
              </p>
            </div>

            <div className="card-surface rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#18151C]">
                Recommended Improvements
              </h3>
              <ul className="space-y-2.5 text-xs text-[#5B5561]">
                {compatibility.improvementActions.map((act) => (
                  <li
                    key={act}
                    className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-3 leading-relaxed"
                  >
                    {act}
                  </li>
                ))}
              </ul>
              <Link
                to="/student/profile"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#D94F96] hover:underline pt-1"
              >
                Update skills in profile →
              </Link>
            </div>
          </div>
        </section>

        {/* Team Formation */}
        <section>
          <TeamFormationPanel project={project} />
        </section>

        {/* Mentors Matched */}
        <section className="card-surface rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#7E67C8]" />
            <h2 className="font-display text-lg font-semibold text-[#18151C]">
              Matched Faculty & Industry Mentors
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[...facultyMatches, ...industryMatches].map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#18151C]">{m.name}</p>
                      <Badge tone={m.kind === 'Faculty' ? 'lavender' : 'pink'}>
                        {m.kind}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#77717D] mt-0.5">{m.subtitle}</p>
                  </div>
                  <Badge tone="success">{m.compatibilityScore}% Fit</Badge>
                </div>
                <p className="text-xs text-[#5B5561]">{m.explanation}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Milestones Preview */}
        {projectMilestones.length > 0 && (
          <section>
            <ProjectProgressPanel
              milestones={projectMilestones}
              editable={Boolean(existingApplication)}
              onUpdateStatus={updateMilestoneStatus}
            />
          </section>
        )}
      </div>
    </WorkspaceLayout>
  );
}
