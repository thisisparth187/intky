import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Check, FileText, Users } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";
import {
  SEEDED_APPLICANTS,
  computeProfessorSkillMatch,
  inferSectionFromSkills,
  useMentorWorkspace,
  type StudentApplicant,
} from "@/features/mentor/store";
import { useCompanyWorkspace } from "@/features/company/store";
import {
  PS_STAGES,
  type AssignedTeamMember,
  type ProblemStatementItem,
  type TeamSectionRole,
} from "@/features/company/types";
import { useStudentWorkspace } from "@/features/student/store";

const TEAM_SECTIONS: TeamSectionRole[] = [
  "Frontend",
  "Backend",
  "AI / ML",
  "DevOps & QA",
];

export default function MentorDashboardPage() {
  const { hydrated, problems, setProblemStage } = useCompanyWorkspace();
  const { bioData, teamRosters, saveTeamRoster } = useMentorWorkspace();
  const { profile: liveStudentProfile, applications: liveApplications } =
    useStudentWorkspace();

  const [sectionDrafts, setSectionDrafts] = useState<
    Record<string, Record<string, TeamSectionRole>>
  >({});
  const [teamNameDrafts, setTeamNameDrafts] = useState<Record<string, string>>(
    {}
  );
  const [notice, setNotice] = useState<string | null>(null);

  const isValidated = bioData.validationStatus === "validated";

  // Merge live student applications from /student/dashboard with seeded candidates
  const allApplicantsForProblem = useMemo(() => {
    return (problemId: string): StudentApplicant[] => {
      const liveApp = liveApplications.find((a) => a.problemId === problemId);
      const list: StudentApplicant[] = [];

      if (liveApp) {
        list.push({
          id: "live-student-1",
          name: liveStudentProfile.fullName,
          email: liveStudentProfile.email,
          skills: liveStudentProfile.skills,
          note:
            liveApp.note ||
            "Applied via Student Dashboard with verified LinkedIn/GitHub profile.",
          appliedAt: liveApp.appliedAt,
          suggestedSection: inferSectionFromSkills(liveStudentProfile.skills),
          isLiveStudent: true,
        });
      }

      for (const candidate of SEEDED_APPLICANTS) {
        if (!list.some((s) => s.email === candidate.email)) {
          list.push(candidate);
        }
      }

      return list;
    };
  }, [liveApplications, liveStudentProfile]);

  function getStudentSection(
    psId: string,
    applicant: StudentApplicant
  ): TeamSectionRole {
    return (
      sectionDrafts[psId]?.[applicant.id] ?? applicant.suggestedSection
    );
  }

  function handleChangeSection(
    psId: string,
    applicantId: string,
    section: TeamSectionRole
  ) {
    setSectionDrafts((prev) => ({
      ...prev,
      [psId]: {
        ...(prev[psId] ?? {}),
        [applicantId]: section,
      },
    }));
  }

  function handleAutoAssignSections(
    psId: string,
    applicants: StudentApplicant[]
  ) {
    const mapped: Record<string, TeamSectionRole> = {};
    for (const stu of applicants) {
      mapped[stu.id] = inferSectionFromSkills(stu.skills);
    }
    setSectionDrafts((prev) => ({ ...prev, [psId]: mapped }));
    setNotice("Students grouped automatically into Frontend, Backend, and AI / ML sections based on their skills.");
  }

  function handleCreateSectionedTeam(
    ps: ProblemStatementItem,
    applicants: StudentApplicant[]
  ) {
    const members: AssignedTeamMember[] = applicants.map((stu) => ({
      name: stu.name,
      email: stu.email,
      section: getStudentSection(ps.id, stu),
      skills: stu.skills,
    }));

    const teamName =
      teamNameDrafts[ps.id]?.trim() || `Team ${ps.id.replace("ps-", "")}`;

    saveTeamRoster(ps.id, members);
    setProblemStage(ps.id, Math.max(ps.completedStage, 3) as 1 | 2 | 3 | 4 | 5, {
      assignedProfessor: bioData.fullName,
      assignedTeam: `${teamName} (${members.length} Students)`,
      teamMembers: members,
    });
    setNotice(
      `Created "${teamName}" with sectioned roles for "${ps.title}" (Stage 3 marked complete).`
    );
  }

  const assignedCount = problems.filter((p) => p.completedStage >= 2).length;
  const teamFormedCount = problems.filter((p) => p.completedStage >= 3).length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <ProfessorPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
        {/* Top Overview */}
        <section className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Professor Workspace
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Skill-Matched Problems &amp; Team Builder
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] text-[#6e6e73]">
              Upload your Bio Data for Company validation, get assigned to
              problem statements matching your skills, review student
              applications, and organize teams by Frontend, Backend, and AI/ML.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full sm:w-auto">
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-3 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[22px] font-bold text-[#19171c]">
                {bioData.skills.length}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Verified Skills
              </p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-3 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[22px] font-bold text-[#7a40ed]">
                {assignedCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Assigned PS
              </p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-3 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[22px] font-bold text-[#19171c]">
                {teamFormedCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Teams Formed
              </p>
            </div>
          </div>
        </section>

        {/* Professor Bio Data Validation Status Card */}
        <section className="mb-8 rounded-2xl border border-[#d7d7db] bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)] flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  isValidated
                    ? "bg-[#7a40ed]/10 border border-[#7a40ed]/30 text-[#7a40ed]"
                    : "border border-[#d7d7db] bg-[#f5ff63] text-[#19171c]"
                }`}
              >
                {isValidated ? (
                  <>
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                      <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                    </span>
                    Bio Data Validated by {bioData.validatedBy || "Company"}
                  </>
                ) : (
                  "Bio Data Pending Company Validation"
                )}
              </span>
              {bioData.bioDataPdfName && (
                <span className="inline-flex items-center gap-1 text-[12px] text-[#6e6e73]">
                  <FileText className="h-3.5 w-3.5 text-[#7a40ed]" />
                  {bioData.bioDataPdfName}
                </span>
              )}
            </div>
            <p className="text-[14px] text-[#6e6e73]">
              Skills in Bio Data:{" "}
              <span className="text-[#19171c] font-semibold">
                {bioData.skills.join(", ")}
              </span>
            </p>
          </div>

          <Link
            to="/mentor/profile"
            className="rounded-full bg-[#19171c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
          >
            Upload / Edit Bio Data
          </Link>
        </section>

        {notice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-4 py-2.5 text-[13px] font-medium text-[#19171c]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                <Check className="h-3 w-3 stroke-[2.75]" />
              </span>
              {notice}
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-[12px] font-semibold text-[#6e6e73] hover:text-[#19171c] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Problem Statements List: Skill Matching + Applied Students + Sectioned Team Builder */}
        {!hydrated ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            Loading problem statements...
          </div>
        ) : (
          <div className="space-y-6">
            {problems.map((ps) => {
              const { matchedSkills, matchPercent } =
                computeProfessorSkillMatch(
                  bioData.skills,
                  ps.title,
                  ps.description
                );
              const isAssigned = ps.completedStage >= 2;
              const applicants = allApplicantsForProblem(ps.id);
              const savedMembers = ps.teamMembers ?? teamRosters[ps.id];

              return (
                <article
                  key={ps.id}
                  className="rounded-2xl border border-[#d7d7db] bg-white p-6 space-y-5 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
                >
                  {/* Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73] mb-1">
                        <span className="font-semibold text-[#7a40ed]">
                          {ps.companyName}
                        </span>
                        <span>•</span>
                        <span>{ps.createdAt}</span>
                        <span>•</span>
                        <span className="rounded-full bg-[#f5ff63] px-2.5 py-0.5 text-[11px] font-semibold text-[#19171c]">
                          {matchPercent}% Skill Match
                        </span>
                      </div>
                      <h2 className="font-display text-[22px] font-bold text-[#19171c]">
                        {ps.title}
                      </h2>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73]">
                        {ps.description}
                      </p>

                      {matchedSkills.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#97979b] mr-1">
                            Matched Your Skills:
                          </span>
                          {matchedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#19171c]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Skill-Based Assignment Button */}
                    <div className="shrink-0">
                      {isAssigned ? (
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-4 py-2 text-[13px] font-semibold text-[#7a40ed]">
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                            <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                          </span>
                          Assigned ({ps.assignedProfessor || bioData.fullName})
                        </span>
                      ) : isValidated ? (
                        <button
                          type="button"
                          onClick={() => {
                            setProblemStage(ps.id, 2, {
                              assignedProfessor: bioData.fullName,
                            });
                            setNotice(
                              `Assigned ${bioData.fullName} to "${ps.title}" based on matched skills.`
                            );
                          }}
                          className="rounded-full bg-[#7a40ed] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
                        >
                          Accept Skill-Matched Assignment
                        </button>
                      ) : (
                        <Link
                          to="/mentor/profile"
                          className="inline-flex rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[12px] font-semibold text-[#19171c] hover:border-[#7a40ed] hover:text-[#7a40ed]"
                        >
                          Awaiting Company Validation
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Applied Students & Sectioned Team Creation (when Professor is assigned) */}
                  {isAssigned && (
                    <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-[#7a40ed]" />
                          <h3 className="font-display text-[17px] font-bold text-[#19171c]">
                            Applied Students &amp; Sectioned Team Builder
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleAutoAssignSections(ps.id, applicants)
                          }
                          className="rounded-full border border-[#7a40ed]/35 bg-[#7a40ed]/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#7a40ed] transition-colors hover:bg-[#7a40ed] hover:text-white cursor-pointer"
                        >
                          Auto-Assign Sections by Skills
                        </button>
                      </div>

                      {/* Applicant Cards with Skill Badges & Section Dropdown */}
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        {applicants.map((stu) => {
                          const currentSection = getStudentSection(ps.id, stu);
                          return (
                            <div
                              key={stu.id}
                              className="rounded-xl border border-[#d7d7db] bg-white p-4 flex flex-col justify-between gap-3"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-[14px] font-semibold text-[#19171c]">
                                    {stu.name}
                                  </p>
                                  {stu.isLiveStudent && (
                                    <span className="rounded-full bg-[#f5ff63] px-2 py-0.5 text-[10px] font-semibold text-[#19171c]">
                                      Applied Live
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-[#6e6e73]">
                                  {stu.email}
                                </p>
                                <p className="mt-1.5 text-[12px] text-[#6e6e73]">
                                  {stu.note}
                                </p>

                                <div className="mt-2.5 flex flex-wrap gap-1">
                                  {stu.skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-2 py-0.5 text-[10px] font-semibold text-[#19171c]"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#97979b] mb-1">
                                  Assign Work Section
                                </label>
                                <select
                                  value={currentSection}
                                  onChange={(e) =>
                                    handleChangeSection(
                                      ps.id,
                                      stu.id,
                                      e.target.value as TeamSectionRole
                                    )
                                  }
                                  className="w-full rounded-lg border border-[#d7d7db] bg-[#f2f1f3] px-2.5 py-1.5 text-[12px] font-medium text-[#19171c] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                                >
                                  {TEAM_SECTIONS.map((sec) => (
                                    <option key={sec} value={sec}>
                                      {sec}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Create / Save Team Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#d7d7db]">
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={teamNameDrafts[ps.id] ?? ""}
                            onChange={(e) =>
                              setTeamNameDrafts((prev) => ({
                                ...prev,
                                [ps.id]: e.target.value,
                              }))
                            }
                            placeholder={
                              ps.assignedTeam || "Team Name (e.g., Team Vertex)"
                            }
                            className="w-56 rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-1.5 text-[13px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                          />
                          {savedMembers && savedMembers.length > 0 && (
                            <span className="text-[12px] text-[#6e6e73]">
                              Active breakdown:{" "}
                              {savedMembers
                                .map((m) => `${m.name} (${m.section})`)
                                .join(" • ")}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleCreateSectionedTeam(ps, applicants)
                          }
                          className="rounded-full bg-[#19171c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
                        >
                          Create Sectioned Team &amp; Assign to PS
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Progress Strip */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {PS_STAGES.map((stage) => {
                      const done = stage.step <= ps.completedStage;
                      return (
                        <span
                          key={stage.step}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            done
                              ? "bg-[#7a40ed]/10 border border-[#7a40ed]/30 text-[#7a40ed]"
                              : "border border-[#d7d7db] bg-[#f5f5f5] text-[#97979b]"
                          }`}
                        >
                          {done && (
                            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                              <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                            </span>
                          )}
                          {stage.label}
                        </span>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
