import { Save, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectProgressPanel } from '../../components/progress/ProjectProgressPanel';
import { useDemo } from '../../context/DemoContext';

export function FacultyMentorshipsPage() {
  const {
    state,
    activeFaculty,
    updateMilestoneStatus,
    updateMentorshipNote,
  } = useDemo();

  const accepted = useMemo(
    () =>
      state.mentorshipRequests.filter(
        (mr) => mr.facultyId === activeFaculty.id && mr.status === 'Accepted'
      ),
    [state.mentorshipRequests, activeFaculty.id]
  );

  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );
  const companyMap = useMemo(
    () => new Map(state.companies.map((c) => [c.id, c])),
    [state.companies]
  );
  const studentMap = useMemo(
    () => new Map(state.students.map((s) => [s.id, s])),
    [state.students]
  );

  return (
    <WorkspaceLayout role="faculty">
      <div className="space-y-6">
        <div>
          <Badge tone="pink">Cohort Supervision</Badge>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
            My Mentorships
          </h1>
          <p className="text-sm text-[#77717D] mt-1">
            Inspect assigned student cohorts, update project milestones, and save mentorship notes.
          </p>
        </div>

        {accepted.length === 0 ? (
          <div className="card-surface rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#18151C]">
              No active mentorships yet
            </p>
            <p className="text-sm text-[#77717D]">
              Accept a pending request or offer mentorship on a matching industry project.
            </p>
            <Link
              to="/faculty/projects"
              className="inline-block rounded-full bg-[#E96BA8] text-white px-5 py-2 text-xs font-medium"
            >
              Discover Projects
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {accepted.map((req) => {
              const project = projectMap.get(req.projectId);
              if (!project) return null;
              const company = companyMap.get(project.companyId);
              const teams = state.teams.filter((t) => t.projectId === project.id);
              const milestones = state.milestones.filter(
                (m) => m.projectId === project.id
              );
              const noteVal = noteDrafts[req.id] ?? req.note;

              return (
                <div key={req.id} className="space-y-4">
                  <div className="card-surface rounded-2xl p-6 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="success">Active Mentorship</Badge>
                          <Badge tone="lavender">{project.domain}</Badge>
                        </div>
                        <h2 className="font-display text-xl font-bold text-[#18151C] mt-2">
                          {project.title}
                        </h2>
                        <p className="text-xs text-[#77717D] mt-0.5">
                          {company?.name} · Duration: {project.durationLabel}
                        </p>
                      </div>
                    </div>

                    {/* Assigned Team Members */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#77717D] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        Student Team Members
                      </p>
                      {teams.length === 0 ? (
                        <p className="text-xs text-[#77717D]">
                          Team formation pending for this project.
                        </p>
                      ) : (
                        <div className="grid gap-2.5 sm:grid-cols-3">
                          {teams.flatMap((t) =>
                            t.members.map((m) => {
                              const stu = studentMap.get(m.studentId);
                              if (!stu) return null;
                              return (
                                <div
                                  key={`${t.id}-${m.studentId}`}
                                  className="rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] p-3"
                                >
                                  <p className="text-sm font-medium text-[#18151C]">
                                    {stu.name}
                                  </p>
                                  <p className="text-xs text-[#D94F96] font-medium">
                                    {m.suggestedRole}
                                  </p>
                                  <p className="text-[11px] text-[#77717D] mt-0.5">
                                    {stu.institution}
                                  </p>
                                </div>
                              );
                            })
                          )}
                        </div>
                      )}
                    </div>

                    {/* Mentorship Note */}
                    <div className="space-y-2 pt-2 border-t border-[#EEE9EF]">
                      <label
                        htmlFor={`note-${req.id}`}
                        className="block text-xs font-medium text-[#4C4752]"
                      >
                        Faculty Mentorship Note
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          id={`note-${req.id}`}
                          type="text"
                          value={noteVal}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [req.id]: e.target.value,
                            }))
                          }
                          className="flex-1 rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
                        />
                        <button
                          type="button"
                          onClick={() => updateMentorshipNote(req.id, noteVal)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#18151C] text-white px-4 py-2 text-xs font-medium cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          Save Note
                        </button>
                      </div>
                    </div>
                  </div>

                  {milestones.length > 0 && (
                    <ProjectProgressPanel
                      milestones={milestones}
                      editable
                      onUpdateStatus={updateMilestoneStatus}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
