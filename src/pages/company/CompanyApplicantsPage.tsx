import { ArrowLeft, Check, Eye, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { getApplicationStatusTone } from '../../utils/badgeTones';
import { Modal } from '../../components/common/Modal';
import { ProgressBar } from '../../components/common/ProgressBar';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';
import type { Student } from '../../types/domain';
import { evaluateStudentProjectCompatibility } from '../../utils/skillMatching';

export function CompanyApplicantsPage() {
  const { projectId } = useParams();
  const { state, activeCompany, updateApplicantStatus } = useDemo();

  const companyProjects = useMemo(
    () => state.projects.filter((p) => p.companyId === activeCompany.id),
    [state.projects, activeCompany.id]
  );

  const [filterProjectId, setFilterProjectId] = useState<string>(
    projectId ?? 'all'
  );
  const [inspecting, setInspecting] = useState<{
    student: Student;
    projectTitle: string;
    matchScore: number;
  } | null>(null);

  const studentMap = useMemo(
    () => new Map(state.students.map((s) => [s.id, s])),
    [state.students]
  );
  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );

  const companyProjectIds = useMemo(
    () => new Set(companyProjects.map((p) => p.id)),
    [companyProjects]
  );

  const visibleApplications = useMemo(() => {
    return state.applications.filter((app) => {
      if (projectId) return app.projectId === projectId;
      if (!companyProjectIds.has(app.projectId)) return false;
      if (filterProjectId !== 'all') return app.projectId === filterProjectId;
      return true;
    });
  }, [state.applications, projectId, companyProjectIds, filterProjectId]);

  const focusedProject = projectId ? projectMap.get(projectId) : null;

  return (
    <WorkspaceLayout role="company">
      <div className="space-y-6">
        {focusedProject && (
          <Link
            to={`/company/projects/${focusedProject.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#77717D] hover:text-[#18151C]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {focusedProject.title}
          </Link>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Talent Review</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              {focusedProject ? `Applicants · ${focusedProject.title}` : 'All Applicants'}
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Review student skill compatibility, inspect profiles, and update selection status.
            </p>
          </div>

          {!projectId && (
            <select
              aria-label="Filter applicants by project"
              value={filterProjectId}
              onChange={(e) => setFilterProjectId(e.target.value)}
              className="rounded-xl border border-[#EEE9EF] bg-white px-3.5 py-2 text-xs font-medium text-[#18151C]"
            >
              <option value="all">All {activeCompany.name} Projects</option>
              {companyProjects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          )}
        </div>

        {visibleApplications.length === 0 ? (
          <div className="card-surface rounded-2xl p-10 text-center text-sm text-[#77717D]">
            No student applications match the selected project filter yet.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleApplications.map((app) => {
              const student = studentMap.get(app.studentId);
              const project = projectMap.get(app.projectId);
              if (!student || !project) return null;

              const compat = evaluateStudentProjectCompatibility(student, project);

              return (
                <div
                  key={app.id}
                  className="card-surface rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FCE4EF] text-xs font-bold text-[#B83B7B]">
                        {student.avatarInitials}
                      </span>
                      <p className="font-display text-base font-semibold text-[#18151C]">
                        {student.name}
                      </p>
                      <Badge tone={getApplicationStatusTone(app.status)}>
                        {app.status}
                      </Badge>
                      <Badge tone="pink">{compat.compatibilityScore}% Match</Badge>
                    </div>

                    <p className="text-xs text-[#77717D]">
                      {student.institution} · Applied {app.appliedAt} for{' '}
                      <span className="font-medium text-[#18151C]">{project.title}</span>
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {student.skills.slice(0, 5).map((sk) => (
                        <span
                          key={sk.skillName}
                          className="rounded-full bg-[#FAF8FA] border border-[#EEE9EF] px-2.5 py-0.5 text-xs text-[#4C4752]"
                        >
                          {sk.skillName} · {sk.proficiency}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setInspecting({
                          student,
                          projectTitle: project.title,
                          matchScore: compat.compatibilityScore,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#EEE9EF] bg-[#FAF8FA] hover:bg-white px-3.5 py-1.5 text-xs font-medium text-[#18151C] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Profile
                    </button>

                    <button
                      type="button"
                      onClick={() => updateApplicantStatus(app.id, 'Shortlisted')}
                      className="rounded-full bg-[#FCE4EF] hover:bg-[#F7D6E6] text-[#B83B7B] px-3.5 py-1.5 text-xs font-medium cursor-pointer"
                    >
                      Shortlist
                    </button>

                    <button
                      type="button"
                      onClick={() => updateApplicantStatus(app.id, 'Selected')}
                      className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#047857] px-3.5 py-1.5 text-xs font-medium cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Select
                    </button>

                    <button
                      type="button"
                      onClick={() => updateApplicantStatus(app.id, 'Rejected')}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] hover:bg-[#FECACA] text-[#B91C1C] px-3 py-1.5 text-xs font-medium cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(inspecting)}
        onClose={() => setInspecting(null)}
        title={inspecting?.student.name ?? 'Student Profile'}
        subtitle={
          inspecting
            ? `${inspecting.student.institution} · ${inspecting.matchScore}% match for ${inspecting.projectTitle}`
            : undefined
        }
      >
        {inspecting && (
          <div className="space-y-4">
            <p className="text-sm text-[#4C4752] leading-relaxed">
              {inspecting.student.bio}
            </p>
            <div className="text-xs text-[#77717D]">
              <strong className="text-[#18151C]">Degree:</strong>{' '}
              {inspecting.student.degree} ({inspecting.student.year})
            </div>
            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#77717D]">
                Verified Skill Profile
              </p>
              {inspecting.student.skills.map((sk) => (
                <div key={sk.skillName} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#18151C]">{sk.skillName}</span>
                    <span className="text-[#77717D]">{sk.proficiency}/100</span>
                  </div>
                  <ProgressBar value={sk.proficiency} heightClass="h-1.5" />
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </WorkspaceLayout>
  );
}
