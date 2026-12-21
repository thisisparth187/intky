import { useMemo, useState } from 'react';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { TeamFormationPanel } from '../../components/teams/TeamFormationPanel';
import { useDemo } from '../../context/DemoContext';

export function StudentTeamsPage() {
  const { state } = useDemo();
  const [selectedProjectId, setSelectedProjectId] = useState(
    state.projects[0]?.id ?? ''
  );

  const selectedProject = useMemo(
    () =>
      state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0],
    [state.projects, selectedProjectId]
  );

  return (
    <WorkspaceLayout role="student">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="pink">Collaborative Cohorts</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              My Teams & Smart Team Formation
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Select an industry challenge to generate a complementary 3–5 student cohort or customize existing teams.
            </p>
          </div>

          <div className="sm:w-80">
            <label
              htmlFor="team-project-select"
              className="block text-xs font-medium text-[#77717D] mb-1"
            >
              Select Project for Team Formation
            </label>
            <select
              id="team-project-select"
              value={selectedProject?.id ?? ''}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-white px-3.5 py-2.5 text-sm text-[#18151C]"
            >
              {state.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedProject && <TeamFormationPanel project={selectedProject} />}
      </div>
    </WorkspaceLayout>
  );
}
