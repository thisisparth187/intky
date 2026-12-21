"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Check, FileText, X } from "lucide-react";
import { StudentPortalHeader } from "@/features/student/StudentPortalHeader";
import {
  extractRequiredSkills,
  useStudentWorkspace,
} from "@/features/student/store";
import { useCompanyWorkspace } from "@/features/company/store";
import {
  PS_STAGES,
  type ProblemStatementItem,
} from "@/features/company/types";

type FilterMode = "all" | "applied" | "open" | "completed";

export default function StudentDashboardPage() {
  const { hydrated, problems, setProblemStage } = useCompanyWorkspace();
  const {
    profile: studentProfile,
    applications,
    applyToProblem,
    hasApplied,
  } = useStudentWorkspace();

  const [filter, setFilter] = useState<FilterMode>("all");
  const [selectedProblem, setSelectedProblem] =
    useState<ProblemStatementItem | null>(null);
  const [applyNote, setApplyNote] = useState("");
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const openForTeamCount = problems.filter((p) => p.completedStage <= 2).length;
  const completedCount = problems.filter((p) => p.completedStage === 5).length;

  const filteredProblems = problems.filter((ps) => {
    if (filter === "applied") return hasApplied(ps.id);
    if (filter === "open") return ps.completedStage <= 2;
    if (filter === "completed") return ps.completedStage === 5;
    return true;
  });

  const requiredSkillGroups = useMemo(() => {
    if (!selectedProblem) return [];
    return extractRequiredSkills(
      selectedProblem.title,
      selectedProblem.description
    );
  }, [selectedProblem]);

  function handleApply(ps: ProblemStatementItem) {
    applyToProblem(ps.id, applyNote);
    if (ps.completedStage === 2) {
      setProblemStage(ps.id, 3, {
        assignedTeam: `${studentProfile.fullName || "Student"} Squad`,
      });
    }
    setApplyNote("");
    setStatusNotice(`Application submitted for "${ps.title}".`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <StudentPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10 pb-12">
        {/* Hero / Overview Header */}
        <section className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Student Workspace
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Company Problem Statements
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-white/70">
              Browse every problem statement uploaded by companies. Click any
              problem statement to inspect full specifications, required
              technical skills, and apply directly.
            </p>
          </div>

          {/* Overview Metrics */}
          <div className="grid grid-cols-3 gap-3 w-full sm:w-auto">
            <div className="glass-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-[22px] font-semibold text-white">
                {problems.length}
              </p>
              <p className="text-[11px] font-medium text-white/55">
                Uploaded PS
              </p>
            </div>
            <div className="glass-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-[22px] font-semibold text-[#ff6b2c]">
                {applications.length}
              </p>
              <p className="text-[11px] font-medium text-white/55">Applied</p>
            </div>
            <div className="glass-surface rounded-2xl px-4 py-3 text-center">
              <p className="text-[22px] font-semibold text-white">
                {openForTeamCount}
              </p>
              <p className="text-[11px] font-medium text-white/55">
                Open Briefs
              </p>
            </div>
          </div>
        </section>

        {statusNotice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-[#ff6b2c]/35 bg-[#ff6b2c]/12 px-4 py-2.5 text-[13px] font-medium text-white"
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ff6b2c] text-white">
                <Check className="h-3 w-3 stroke-[2.75]" />
              </span>
              {statusNotice}
            </span>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              className="text-[12px] font-semibold text-white/60 hover:text-white cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter Bar */}
        <section className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${problems.length})` },
                { id: "open", label: `Open (${openForTeamCount})` },
                { id: "applied", label: `Applied (${applications.length})` },
                { id: "completed", label: `Completed (${completedCount})` },
              ] as { id: FilterMode; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#ff6b2c] text-white shadow-[0_0_18px_rgba(255,107,44,0.35)]"
                      : "border border-white/15 bg-white/[0.04] text-white/75 hover:bg-white/[0.09] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-white/50">
            Click a card to view required skills &amp; apply
          </span>
        </section>

        {/* Company Problem Statements Grid */}
        {!hydrated ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="glass-surface h-48 animate-pulse rounded-2xl p-6" />
            <div className="glass-surface h-48 animate-pulse rounded-2xl p-6" />
          </div>
        ) : filteredProblems.length === 0 ? (
          <div className="glass-surface rounded-2xl p-8 text-center">
            <p className="text-[15px] text-white/60">
              No company problem statements match this filter right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredProblems.map((ps) => {
              const applied = hasApplied(ps.id);
              const previewSkills = extractRequiredSkills(
                ps.title,
                ps.description
              )
                .flatMap((g) => g.items)
                .slice(0, 4);

              return (
                <article
                  key={ps.id}
                  onClick={() => setSelectedProblem(ps)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProblem(ps);
                    }
                  }}
                  className="glass-surface group flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-[#ff6b2c]/55 hover:-translate-y-0.5 cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 text-[12px] text-white/55">
                        <span className="font-semibold text-[#ff6b2c]">
                          {ps.companyName}
                        </span>
                        <span>•</span>
                        <span>{ps.createdAt}</span>
                      </div>

                      {applied ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ff6b2c]/20 border border-[#ff6b2c]/45 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff6b2c]">
                          <Check className="h-3 w-3" />
                          Applied
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/65">
                          Stage {ps.completedStage}/5
                        </span>
                      )}
                    </div>

                    <h2 className="text-[21px] font-normal leading-snug text-white group-hover:text-[#ff6b2c] transition-colors">
                      {ps.title}
                    </h2>

                    <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-white/70">
                      {ps.description}
                    </p>

                    {/* Preview Skills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {previewSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-[13px]">
                    <div className="flex items-center gap-2 text-white/55">
                      {ps.pdfName && (
                        <span className="inline-flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-[#ff6b2c]" />
                          PDF Brief
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#ff6b2c]">
                      View Details &amp; Skills
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Problem Statement Detail & Apply Modal */}
      {selectedProblem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProblem.title}
          onClick={() => setSelectedProblem(null)}
        >
          <div
            className="glass-surface max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#111111]/95 p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/55">
                  <span className="font-semibold text-[#ff6b2c]">
                    {selectedProblem.companyName}
                  </span>
                  <span>•</span>
                  <span>Uploaded {selectedProblem.createdAt}</span>
                </div>
                <h2 className="mt-1.5 text-[24px] sm:text-[28px] font-normal leading-snug text-white">
                  {selectedProblem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProblem(null)}
                aria-label="Close problem details"
                className="rounded-full border border-white/15 bg-white/[0.06] p-2 text-white/70 hover:bg-white/[0.14] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Full Description & PDF */}
            <div className="mt-5 space-y-4">
              <div>
                <h3 className="text-[14px] font-semibold uppercase tracking-wider text-white/55">
                  Problem Details
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85 whitespace-pre-line">
                  {selectedProblem.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedProblem.pdfName && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-medium text-white/85">
                    <FileText className="h-3.5 w-3.5 text-[#ff6b2c]" />
                    {selectedProblem.pdfDataUrl ? (
                      <a
                        href={selectedProblem.pdfDataUrl}
                        download={selectedProblem.pdfName}
                        className="hover:underline"
                      >
                        {selectedProblem.pdfName}
                      </a>
                    ) : (
                      <span>{selectedProblem.pdfName}</span>
                    )}
                    {selectedProblem.pdfSizeLabel && (
                      <span className="text-white/45">
                        ({selectedProblem.pdfSizeLabel})
                      </span>
                    )}
                  </span>
                )}
                {selectedProblem.assignedProfessor && (
                  <span className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[12px] text-white/80">
                    Professor: {selectedProblem.assignedProfessor}
                  </span>
                )}
              </div>

              {/* Skills Required Section */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-[15px] font-semibold text-white">
                  Skills Required for this Project
                </h3>
                <p className="mt-0.5 text-[12px] text-white/50">
                  Technical stack and competencies extracted for team readiness.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {requiredSkillGroups.map((group) => (
                    <div key={group.category}>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ff6b2c] mb-2">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-medium text-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact 5-Stage Progress Strip */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-2">
                  Project Milestone Status ({selectedProblem.completedStage}/5)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PS_STAGES.map((stage) => {
                    const done = stage.step <= selectedProblem.completedStage;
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
              </div>

              {/* Apply Section Below Details & Skills */}
              <div className="border-t border-white/10 pt-5">
                {hasApplied(selectedProblem.id) ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ff6b2c]/40 bg-[#ff6b2c]/12 px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff6b2c] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold text-white">
                          Application Submitted
                        </p>
                        <p className="text-[12px] text-white/65">
                          Your profile &amp; AI skill links are attached to this
                          project.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label
                      htmlFor="apply-pitch"
                      className="block text-[13px] font-semibold text-white"
                    >
                      Apply for this Project
                    </label>
                    <textarea
                      id="apply-pitch"
                      rows={2}
                      value={applyNote}
                      onChange={(e) => setApplyNote(e.target.value)}
                      placeholder="Optional note: share your relevant skills, team members, or approach..."
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[12px] text-white/50">
                        Applying as{" "}
                        <strong className="text-white">
                          {studentProfile.fullName}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleApply(selectedProblem)}
                        className="rounded-full bg-[#ff6b2c] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_24px_rgba(255,107,44,0.4)] transition-colors hover:bg-[#e55619] cursor-pointer"
                      >
                        Apply for Project
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
