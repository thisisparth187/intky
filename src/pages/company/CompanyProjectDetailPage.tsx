import { ArrowLeft, Users } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { getDifficultyTone } from '../../utils/badgeTones';
import { ProgressBar } from '../../components/common/ProgressBar';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectProgressPanel } from '../../components/progress/ProjectProgressPanel';
import { TeamFormationPanel } from '../../components/teams/TeamFormationPanel';
import { useDemo } from '../../context/DemoContext';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';

export function CompanyProjectDetailPage() {
  const { projectId } = useParams();
  const { state, updateMilestoneStatus } = useDemo();

  const project = useMemo(
    () => state.projects.find((p) => p.id === projectId),
    [state.projects, projectId]
  );

  const company = useMemo(
    () => state.companies.find((c) => c.id === project?.companyId),
    [state.companies, project]
  );

  const difficulty = useMemo(
    () => (project ? calculateProjectDifficulty(project, state.students) : null),
    [project, state.students]
  );

  const applicantCount = useMemo(
    () => state.applications.filter((a) => a.projectId === project?.id).length,
    [state.applications, project]
  );

  const projectMilestones = useMemo(
    () => state.milestones.filter((m) => m.projectId === project?.id),
    [state.milestones, project]
  );

  if (!project || !difficulty) {
    return (
      <WorkspaceLayout role="company">
        <div className="card-surface rounded-2xl p-10 text-center space-y-3">
          <h1 className="font-display text-xl font-bold text-[#18151C]">
            Project Not Found
          </h1>
          <Link
            to="/company/projects"
            className="inline-block rounded-full bg-[#E96BA8] text-white px-5 py-2 text-xs font-medium"
          >
            Back to My Projects
          </Link>
        </div>
      </WorkspaceLayout>
    );
  }

  return (
    <WorkspaceLayout role="company">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Link
            to="/company/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#77717D] hover:text-[#18151C]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to My Projects
          </Link>

          <Link
            to={`/company/projects/${project.id}/applicants`}
            className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2 text-xs font-medium pill-shadow self-start sm:self-auto"
          >
            <Users className="w-3.5 h-3.5" />
            Review Applicants ({applicantCount})
          </Link>
        </div>

        <section className="card-surface rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="lavender">{project.domain}</Badge>
            <Badge tone="neutral">{project.durationLabel}</Badge>
            <Badge tone={getDifficultyTone(difficulty.tier)}>
              Difficulty: {difficulty.tier} ({difficulty.score}/100)
            </Badge>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C]">
            {project.title}
          </h1>
          <p className="text-sm text-[#4C4752] leading-relaxed">
            {project.problemStatement}
          </p>
          <p className="text-xs text-[#77717D]">
            Sponsor: {company?.name} · Team size: {project.teamSizeMin}–{project.teamSizeMax} · Target: {project.preferredLevel}
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-3 border-t border-[#EEE9EF]">
            {difficulty.factors.map((f) => (
              <div key={f.label} className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-3 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#18151C]">{f.label}</span>
                  <span className="font-semibold text-[#7E67C8]">{f.score}</span>
                </div>
                <ProgressBar value={f.score} tone="lavender" heightClass="h-1.5" />
              </div>
            ))}
          </div>
        </section>

        <TeamFormationPanel project={project} />

        {projectMilestones.length > 0 && (
          <ProjectProgressPanel
            milestones={projectMilestones}
            editable
            onUpdateStatus={updateMilestoneStatus}
          />
        )}
      </div>
    </WorkspaceLayout>
  );
}
