import { CheckCircle2, Plus, UserMinus, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import type { Project, Student, SuggestedTeamResult } from '../../types/domain';
import { computeTeamCoverage, suggestTeamForProject } from '../../utils/teamMatching';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';

interface TeamFormationPanelProps {
  project: Project;
}

export function TeamFormationPanel({ project }: TeamFormationPanelProps) {
  const { state, createTeamFromSuggestion, addMemberToTeam, removeMemberFromTeam } =
    useDemo();
  const [suggestion, setSuggestion] = useState<SuggestedTeamResult | null>(null);
  const [customTeamName, setCustomTeamName] = useState('');
  const [draftMembers, setDraftMembers] = useState<
    { studentId: string; suggestedRole: string; contributionSummary: string }[]
  >([]);
  const [selectedAddStudentId, setSelectedAddStudentId] = useState('');

  const existingTeams = useMemo(
    () => state.teams.filter((t) => t.projectId === project.id),
    [state.teams, project.id]
  );

  const studentMap = useMemo(
    () => new Map(state.students.map((s) => [s.id, s])),
    [state.students]
  );

  const handleSuggest = () => {
    const result = suggestTeamForProject(project, state.students, project.teamSizeMax);
    setSuggestion(result);
    setCustomTeamName(result.suggestedName);
    setDraftMembers(
      result.members.map((m) => ({
        studentId: m.studentId,
        suggestedRole: m.suggestedRole,
        contributionSummary: m.contributionSummary,
      }))
    );
  };

  const draftStudentObjects = useMemo(
    () =>
      draftMembers
        .map((m) => studentMap.get(m.studentId))
        .filter((s): s is Student => Boolean(s)),
    [draftMembers, studentMap]
  );

  const draftCoverage = useMemo(
    () => computeTeamCoverage(project, draftStudentObjects),
    [project, draftStudentObjects]
  );

  const availableToAddInDraft = useMemo(
    () =>
      state.students.filter(
        (s) => !draftMembers.some((dm) => dm.studentId === s.id)
      ),
    [state.students, draftMembers]
  );

  const handleAddDraftMember = () => {
    if (!selectedAddStudentId) return;
    const stu = studentMap.get(selectedAddStudentId);
    if (!stu) return;
    setDraftMembers((prev) => [
      ...prev,
      {
        studentId: stu.id,
        suggestedRole: 'Complementary Contributor',
        contributionSummary: `Adds ${stu.skills
          .slice(0, 3)
          .map((sk) => sk.skillName)
          .join(', ')} capacity.`,
      },
    ]);
    setSelectedAddStudentId('');
  };

  const handleSaveTeam = () => {
    if (draftMembers.length === 0) return;
    createTeamFromSuggestion(project.id, customTeamName, draftMembers);
    setSuggestion(null);
    setDraftMembers([]);
  };

  return (
    <div className="space-y-5">
      {/* Header + Suggest CTA */}
      <div className="card-surface rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-semibold text-[#18151C]">
              Smart Team Formation
            </h3>
            <Badge tone="lavender">Deterministic Demo Matching</Badge>
          </div>
          <p className="text-sm text-[#77717D] mt-1">
            Assembles 3–5 students with complementary skills to maximize coverage across all project requirements.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSuggest}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2.5 text-sm font-medium transition-colors pill-shadow shrink-0 cursor-pointer"
        >
          <Users className="w-4 h-4" />
          Suggest Team
        </button>
      </div>

      {/* Draft Suggestion Editor */}
      {suggestion && (
        <div className="card-surface rounded-2xl p-5 border-[#F2CFE0] bg-[#FDF9FC] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1">
              <label
                htmlFor="suggested-team-name"
                className="block text-xs font-medium text-[#77717D] mb-1"
              >
                Suggested Team Name
              </label>
              <input
                id="suggested-team-name"
                type="text"
                value={customTeamName}
                onChange={(e) => setCustomTeamName(e.target.value)}
                className="w-full sm:max-w-xs rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-sm font-medium text-[#18151C]"
              />
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-[#77717D]">Combined Team Skill Coverage</p>
              <p className="font-display text-2xl font-bold text-[#D94F96]">
                {draftCoverage.overallCoveragePercent}%
              </p>
            </div>
          </div>

          <ProgressBar value={draftCoverage.overallCoveragePercent} label="Team skill coverage" />

          <div className="flex flex-wrap gap-1.5 text-xs">
            {draftCoverage.coveredSkillNames.map((sk) => (
              <Badge key={sk} tone="success">
                <CheckCircle2 className="w-3 h-3" />
                {sk}
              </Badge>
            ))}
            {draftCoverage.uncoveredSkillNames.map((sk) => (
              <Badge key={sk} tone="warning">
                Gap: {sk}
              </Badge>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {draftMembers.map((member) => {
              const stu = studentMap.get(member.studentId);
              if (!stu) return null;
              return (
                <div
                  key={member.studentId}
                  className="rounded-xl border border-[#EEE9EF] bg-white p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCE4EF] text-xs font-semibold text-[#B83B7B]">
                        {stu.avatarInitials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#18151C] truncate">
                          {stu.name}
                        </p>
                        <p className="text-xs text-[#D94F96] font-medium truncate">
                          {member.suggestedRole}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#77717D] mt-2 leading-relaxed">
                      {member.contributionSummary}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {stu.skills.slice(0, 3).map((sk) => (
                        <span
                          key={sk.skillName}
                          className="rounded-full bg-[#FAF8FA] border border-[#EEE9EF] px-2 py-0.5 text-[11px] text-[#4C4752]"
                        >
                          {sk.skillName} · {sk.proficiency}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftMembers((prev) =>
                        prev.filter((m) => m.studentId !== member.studentId)
                      )
                    }
                    aria-label={`Remove ${stu.name} from draft team`}
                    className="rounded-lg p-1.5 text-[#77717D] hover:bg-[#FEF2F2] hover:text-[#B91C1C] transition-colors shrink-0"
                  >
                    <UserMinus className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#EEE9EF]">
            <div className="flex items-center gap-2">
              <select
                aria-label="Select candidate to add to team"
                value={selectedAddStudentId}
                onChange={(e) => setSelectedAddStudentId(e.target.value)}
                className="rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs text-[#18151C]"
              >
                <option value="">Add candidate to roster...</option>
                {availableToAddInDraft.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.skills.slice(0, 2).map((k) => k.skillName).join(', ')})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddDraftMember}
                disabled={!selectedAddStudentId}
                className="inline-flex items-center gap-1 rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs font-medium text-[#18151C] hover:bg-[#FAF8FA] disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSuggestion(null);
                  setDraftMembers([]);
                }}
                className="rounded-full px-4 py-2 text-xs font-medium text-[#77717D] hover:text-[#18151C]"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={handleSaveTeam}
                disabled={draftMembers.length === 0}
                className="rounded-full bg-[#18151C] hover:bg-[#2E2935] text-white px-5 py-2 text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
              >
                Create Team ({draftMembers.length} members)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Existing Formed Teams */}
      {existingTeams.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-[#18151C]">
            Active Teams for this Project ({existingTeams.length})
          </h4>
          {existingTeams.map((team) => {
            const memberStudents = team.members
              .map((m) => studentMap.get(m.studentId))
              .filter((s): s is Student => Boolean(s));
            const cov = computeTeamCoverage(project, memberStudents);
            const candidatesToAdd = state.students.filter(
              (s) => !team.members.some((m) => m.studentId === s.id)
            );

            return (
              <div key={team.id} className="card-surface rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEE8FB] text-[#5A45A2]">
                      <Users className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-[#18151C]">
                        {team.name}
                      </p>
                      <p className="text-xs text-[#77717D]">
                        {team.members.length} members · Formed {team.createdAt}
                      </p>
                    </div>
                  </div>
                  <Badge tone="pink">{cov.overallCoveragePercent}% Skill Coverage</Badge>
                </div>

                <ProgressBar value={cov.overallCoveragePercent} tone="lavender" />

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {team.members.map((m) => {
                    const stu = studentMap.get(m.studentId);
                    if (!stu) return null;
                    return (
                      <div
                        key={m.studentId}
                        className="rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] p-3 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#18151C] truncate">
                            {stu.name}
                          </p>
                          <p className="text-xs text-[#7E67C8] font-medium truncate">
                            {m.suggestedRole}
                          </p>
                          <p className="text-[11px] text-[#77717D] mt-1 line-clamp-2">
                            {m.contributionSummary}
                          </p>
                        </div>
                        {team.members.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMemberFromTeam(team.id, m.studentId)}
                            aria-label={`Remove ${stu.name}`}
                            className="text-[#77717D] hover:text-[#B91C1C] p-1 shrink-0"
                          >
                            <UserMinus className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {candidatesToAdd.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EEE9EF]">
                    <span className="text-xs text-[#77717D]">Quick add member:</span>
                    {candidatesToAdd.slice(0, 3).map((cand) => (
                      <button
                        key={cand.id}
                        type="button"
                        onClick={() =>
                          addMemberToTeam(team.id, {
                            studentId: cand.id,
                            suggestedRole: 'Specialist Contributor',
                            contributionSummary: `Adds ${cand.skills
                              .slice(0, 2)
                              .map((sk) => sk.skillName)
                              .join(' & ')} expertise.`,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#EEE9EF] bg-white hover:bg-[#FCE4EF] px-2.5 py-1 text-xs text-[#18151C] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                        {cand.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
