"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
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
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <ProfessorPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
        {/* Top Overview */}
        <section className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Professor Workspace
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Skill-Matched Problems &amp; Team Builder
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] text-white/70">
              Upload your Bio Data for Company validation, get assigned to
              problem statements matching your skills, review student
              applications, and organize teams by Frontend, Backend, and AI/ML.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full sm:w-auto">
            <div className="glass-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-[22px] font-semibold text-white">
                {bioData.skills.length}
              </p>
              <p className="text-[11px] font-medium text-white/50">
                Verified Skills
              </p>
            </div>
            <div className="glass-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-[22px] font-semibold text-[#ff6b2c]">
                {assignedCount}
              </p>
              <p className="text-[11px] font-medium text-white/50">
                Assigned PS
              </p>
            </div>
            <div className="glass-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-[22px] font-semibold text-white">
                {teamFormedCount}
              </p>
              <p className="text-[11px] font-medium text-white/50">
                Teams Formed
              </p>
            </div>
          </div>
        </section>

        {/* Professor Bio Data Validation Status Card */}
        <section className="mb-8 glass-surface rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  isValidated
                    ? "bg-[#ff6b2c]/20 border border-[#ff6b2c]/45 text-white"
                    : "border border-white/15 bg-white/[0.05] text-white/80"
                }`}
              >
                {isValidated ? (
                  <>
                    <Check className="h-3 w-3 text-[#ff6b2c]" />
                    Bio Data Validated by {bioData.validatedBy || "Company"}
                  </>
                ) : (
                  "Bio Data Pending Company Validation"
                )}
              </span>
              {bioData.bioDataPdfName && (
                <span className="inline-flex items-center gap-1 text-[12px] text-white/60">
                  <FileText className="h-3.5 w-3.5 text-[#ff6b2c]" />
                  {bioData.bioDataPdfName}
                </span>
              )}
            </div>
            <p className="text-[14px] text-white/80">
              Skills in Bio Data:{" "}
              <span className="text-white font-medium">
                {bioData.skills.join(", ")}
              </span>
            </p>
          </div>

          <Link
            href="/mentor/profile"
            className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_0_18px_rgba(255,107,44,0.35)] hover:bg-[#e55619]"
          >
            Upload / Edit Bio Data
          </Link>
        </section>

        {notice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-[#ff6b2c]/35 bg-[#ff6b2c]/12 px-4 py-2.5 text-[13px] font-medium text-white"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#ff6b2c]" />
              {notice}
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-[12px] text-white/60 hover:text-white cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Problem Statements List: Skill Matching + Applied Students + Sectioned Team Builder */}
        {!hydrated ? (
          <div className="glass-surface rounded-2xl p-8 text-center text-white/70">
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
                  className="glass-surface rounded-2xl p-6 space-y-5"
                >
                  {/* Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/55 mb-1">
                        <span className="font-semibold text-[#ff6b2c]">
                          {ps.companyName}
                        </span>
                        <span>•</span>
                        <span>{ps.createdAt}</span>
                        <span>•</span>
                        <span className="rounded-full border border-[#ff6b2c]/40 bg-[#ff6b2c]/12 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          {matchPercent}% Skill Match
                        </span>
                      </div>
                      <h2 className="text-[22px] font-normal text-white">
                        {ps.title}
                      </h2>
                      <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                        {ps.description}
                      </p>

                      {matchedSkills.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50 mr-1">
                            Matched Your Skills:
                          </span>
                          {matchedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-white"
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
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff6b2c]/45 bg-[#ff6b2c]/15 px-4 py-2 text-[13px] font-semibold text-white">
                          <Check className="h-4 w-4 text-[#ff6b2c]" />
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
                          className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.35)] hover:bg-[#e55619] cursor-pointer"
                        >
                          Accept Skill-Matched Assignment
                        </button>
                      ) : (
                        <Link
                          href="/mentor/profile"
                          className="inline-flex rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-[12px] font-semibold text-white/75 hover:border-[#ff6b2c] hover:text-white"
                        >
                          Awaiting Company Validation
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Applied Students & Sectioned Team Creation (when Professor is assigned) */}
                  {isAssigned && (
                    <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-[#ff6b2c]" />
                          <h3 className="text-[17px] font-normal text-white">
                            Applied Students &amp; Sectioned Team Builder
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleAutoAssignSections(ps.id, applicants)
                          }
                          className="rounded-full border border-[#ff6b2c]/50 bg-[#ff6b2c]/12 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#ff6b2c] cursor-pointer"
                        >
                          Auto-Assign Sections by Skills
                        </button>
                      </div>

                      {/* Applicant Cards with Skill Badges & Section Dropdown */}
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {applicants.map((stu) => {
                          const currentSection = getStudentSection(ps.id, stu);
                          return (
                            <div
                              key={stu.id}
                              className="rounded-xl border border-white/10 bg-[#141414]/80 p-4 flex flex-col justify-between gap-3"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-[14px] font-semibold text-white">
                                    {stu.name}
                                  </p>
                                  {stu.isLiveStudent && (
                                    <span className="rounded-full bg-[#ff6b2c]/20 px-2 py-0.5 text-[10px] font-semibold text-[#ff6b2c]">
                                      Applied Live
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-white/50">
                                  {stu.email}
                                </p>
                                <p className="mt-1.5 text-[12px] text-white/70">
                                  {stu.note}
                                </p>

                                <div className="mt-2.5 flex flex-wrap gap-1">
                                  {stu.skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-white/85"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold uppercase tracking-wider text-white/50 mb-1">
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
                                  className="w-full rounded-lg border border-white/15 bg-[#0c0c0c] px-2.5 py-1.5 text-[12px] text-white focus:border-[#ff6b2c] focus:outline-none"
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
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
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
                            className="w-56 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] text-white placeholder:text-white/40 focus:border-[#ff6b2c] focus:outline-none"
                          />
                          {savedMembers && savedMembers.length > 0 && (
                            <span className="text-[12px] text-white/60">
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
                          className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.35)] hover:bg-[#e55619] cursor-pointer"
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
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${
                            done
                              ? "bg-[#ff6b2c]/20 border border-[#ff6b2c]/45 text-white"
                              : "border border-white/10 bg-white/[0.02] text-white/45"
                          }`}
                        >
                          {done && <Check className="h-3 w-3 text-[#ff6b2c]" />}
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
