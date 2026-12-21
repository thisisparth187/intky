import { ArrowUpRight, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { getApplicationStatusTone } from '../../utils/badgeTones';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectProgressPanel } from '../../components/progress/ProjectProgressPanel';
import { useDemo } from '../../context/DemoContext';
import { evaluateStudentProjectCompatibility } from '../../utils/skillMatching';

export function StudentApplicationsPage() {
  const { state, activeStudent, withdrawApplication, updateMilestoneStatus } = useDemo();

  const myApps = useMemo(
    () => state.applications.filter((a) => a.studentId === activeStudent.id),
    [state.applications, activeStudent.id]
  );

  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );

  const companyMap = useMemo(
    () => new Map(state.companies.map((c) => [c.id, c])),
    [state.companies]
  );

  // Active team projects for milestone tracking
  const activeProjectIds = useMemo(() => {
    const ids = new Set<string>();
    for (const app of myApps) {
      if (app.status === 'Shortlisted' || app.status === 'Selected') {
        ids.add(app.projectId);
      }
    }
    for (const t of state.teams) {
      if (t.members.some((m) => m.studentId === activeStudent.id)) {
        ids.add(t.projectId);
      }
    }
    return Array.from(ids);
  }, [myApps, state.teams, activeStudent.id]);

  return (
    <WorkspaceLayout role="student">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Applications & Milestones</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              My Applications
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Track your submitted industry challenge applications and update milestones on active cohorts.
            </p>
          </div>
          <Link
            to="/student/projects"
            className="rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2 text-xs font-medium pill-shadow self-start sm:self-auto"
          >
            Find More Projects
          </Link>
        </div>

        {myApps.length === 0 ? (
          <div className="card-surface rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#18151C]">
              No applications submitted yet
            </p>
            <p className="text-sm text-[#77717D]">
              Explore industry challenges to view your skill-gap breakdown and submit an application.
            </p>
            <Link
              to="/student/projects"
              className="inline-block rounded-full bg-[#18151C] text-white px-5 py-2 text-xs font-medium"
            >
              Explore Projects
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {myApps.map((app) => {
              const project = projectMap.get(app.projectId);
              if (!project) return null;
              const company = companyMap.get(project.companyId);
              const compat = evaluateStudentProjectCompatibility(activeStudent, project);

              return (
                <div
                  key={app.id}
                  className="card-surface rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={getApplicationStatusTone(app.status)}>
                        {app.status}
                      </Badge>
                      <Badge tone="pink">{compat.compatibilityScore}% Match</Badge>
                      <span className="text-xs text-[#77717D]">Applied {app.appliedAt}</span>
                    </div>
                    <Link
                      to={`/student/projects/${project.id}`}
                      className="block font-display text-lg font-semibold text-[#18151C] hover:text-[#D94F96]"
                    >
                      {project.title}
                    </Link>
                    <p className="text-xs text-[#77717D]">
                      {company?.name} · {project.domain} · Role fit: {compat.recommendedRole}
                    </p>
                    {app.note && (
                      <p className="text-xs text-[#5B5561] pt-1">Note: {app.note}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/student/projects/${project.id}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#EEE9EF] bg-[#FAF8FA] hover:bg-[#FCE4EF] px-4 py-2 text-xs font-medium text-[#18151C]"
                    >
                      View Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => withdrawApplication(app.id)}
                      aria-label={`Withdraw application for ${project.title}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#EEE9EF] hover:border-[#FECACA] hover:bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#77717D] hover:text-[#B91C1C] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Withdraw
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Active Project Milestone Progress */}
        {activeProjectIds.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#18151C]">
              Active Project Milestones
            </h2>
            {activeProjectIds.map((pid) => {
              const proj = projectMap.get(pid);
              const ms = state.milestones.filter((m) => m.projectId === pid);
              if (!proj || ms.length === 0) return null;
              return (
                <div key={pid} className="space-y-2">
                  <p className="text-sm font-semibold text-[#18151C]">{proj.title}</p>
                  <ProjectProgressPanel
                    milestones={ms}
                    editable
                    onUpdateStatus={updateMilestoneStatus}
                  />
                </div>
              );
            })}
          </section>
        )}
      </div>
    </WorkspaceLayout>
  );
}
