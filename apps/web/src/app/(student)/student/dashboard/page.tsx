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
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <StudentPortalHeader />

      <main className="w-full flex-1 px-4 sm:px-6 lg:px-10 py-8">
        {/* Hero / Overview Header */}
        <section className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Student Workspace
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Company Problem Statements
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#6e6e73]">
              Browse every problem statement uploaded by companies. Click any
              problem statement to inspect full specifications, required
              technical skills, and apply directly.
            </p>
          </div>

          {/* Overview Metrics */}
          <div className="grid grid-cols-3 gap-3 w-full sm:w-auto">
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-3 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[22px] font-bold text-[#19171c]">
                {problems.length}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Uploaded PS
              </p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-3 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[22px] font-bold text-[#7a40ed]">
                {applications.length}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">Applied</p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-3 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[22px] font-bold text-[#19171c]">
                {openForTeamCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Open Briefs
              </p>
            </div>
          </div>
        </section>

        {statusNotice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-4 py-2.5 text-[13px] font-medium text-[#19171c]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                <Check className="h-3 w-3 stroke-[2.75]" />
              </span>
              {statusNotice}
            </span>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              className="text-[12px] font-semibold text-[#6e6e73] hover:text-[#19171c] cursor-pointer"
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
                      ? "bg-[#19171c] text-white"
                      : "border border-[#d7d7db] bg-[#f2f1f3] text-[#19171c]/75 hover:bg-[#e5e4e7] hover:text-[#19171c]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-[#6e6e73]">
            Click a card to view required skills &amp; apply
          </span>
        </section>

        {/* Company Problem Statements Grid */}
        {!hydrated ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <div className="h-48 animate-pulse rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-6" />
            <div className="h-48 animate-pulse rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-6" />
            <div className="h-48 animate-pulse rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-6" />
          </div>
        ) : filteredProblems.length === 0 ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <p className="text-[15px] text-[#6e6e73]">
              No company problem statements match this filter right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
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
                  className="group flex flex-col justify-between rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)] transition-all hover:border-[#7a40ed] hover:shadow-[0_10px_28px_rgba(122,64,237,0.10)] hover:-translate-y-0.5 cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 text-[12px] text-[#6e6e73]">
                        <span className="font-semibold text-[#7a40ed]">
                          {ps.companyName}
                        </span>
                        <span>•</span>
                        <span>{ps.createdAt}</span>
                      </div>

                      {applied ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#f5ff63] px-2.5 py-0.5 text-[11px] font-semibold text-[#19171c]">
                          <Check className="h-3 w-3 text-[#7a40ed] stroke-[2.75]" />
                          Applied
                        </span>
                      ) : (
                        <span className="rounded-full border border-[#d7d7db] bg-[#f5f5f5] px-2.5 py-0.5 text-[11px] font-medium text-[#6e6e73]">
                          Stage {ps.completedStage}/5
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-[21px] font-bold leading-snug text-[#19171c] group-hover:text-[#7a40ed] transition-colors">
                      {ps.title}
                    </h2>

                    <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[#6e6e73]">
                      {ps.description}
                    </p>

                    {/* Preview Skills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {previewSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-2.5 py-1 text-[11px] font-semibold text-[#19171c]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#f2f1f3] pt-3.5 text-[13px]">
                    <div className="flex items-center gap-2 text-[#6e6e73]">
                      {ps.pdfName && (
                        <span className="inline-flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-[#7a40ed]" />
                          PDF Brief
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#7a40ed]">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#19171c]/45 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProblem.title}
          onClick={() => setSelectedProblem(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#d7d7db] bg-white p-6 sm:p-8 shadow-[0_24px_80px_rgba(25,23,28,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#f2f1f3] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73]">
                  <span className="font-semibold text-[#7a40ed]">
                    {selectedProblem.companyName}
                  </span>
                  <span>•</span>
                  <span>Uploaded {selectedProblem.createdAt}</span>
                </div>
                <h2 className="mt-1.5 font-display text-[24px] sm:text-[28px] font-bold leading-snug text-[#19171c]">
                  {selectedProblem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProblem(null)}
                aria-label="Close problem details"
                className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] p-2 text-[#6e6e73] hover:bg-[#e5e4e7] hover:text-[#19171c] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Full Description & PDF */}
            <div className="mt-5 space-y-4">
              <div>
                <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#97979b]">
                  Problem Details
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#19171c] whitespace-pre-line">
                  {selectedProblem.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedProblem.pdfName && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7d7db] bg-[#f5f5f5] px-3.5 py-1.5 text-[12px] font-medium text-[#19171c]">
                    <FileText className="h-3.5 w-3.5 text-[#7a40ed]" />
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
                      <span className="text-[#6e6e73]">
                        ({selectedProblem.pdfSizeLabel})
                      </span>
                    )}
                  </span>
                )}
                {selectedProblem.assignedProfessor && (
                  <span className="rounded-full border border-[#d7d7db] bg-[#f5f5f5] px-3.5 py-1.5 text-[12px] font-medium text-[#19171c]">
                    Professor: {selectedProblem.assignedProfessor}
                  </span>
                )}
              </div>

              {/* Skills Required Section */}
              <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#19171c]">
                  Skills Required for this Project
                </h3>
                <p className="mt-0.5 text-[12px] text-[#6e6e73]">
                  Technical stack and competencies extracted for team readiness.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {requiredSkillGroups.map((group) => (
                    <div key={group.category}>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7a40ed] mb-2">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-3 py-1 text-[12px] font-semibold text-[#19171c]"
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
              <div className="rounded-xl border border-[#d7d7db] bg-[#f5f5f5] px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
                  Project Milestone Status ({selectedProblem.completedStage}/5)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PS_STAGES.map((stage) => {
                    const done = stage.step <= selectedProblem.completedStage;
                    return (
                      <span
                        key={stage.step}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                          done
                            ? "bg-[#7a40ed]/10 border border-[#7a40ed]/30 text-[#7a40ed]"
                            : "border border-[#d7d7db] bg-white text-[#97979b]"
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
              </div>

              {/* Apply Section Below Details & Skills */}
              <div className="border-t border-[#f2f1f3] pt-5">
                {hasApplied(selectedProblem.id) ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold text-[#19171c]">
                          Application Submitted
                        </p>
                        <p className="text-[12px] text-[#6e6e73]">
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
                      className="block text-[13px] font-semibold text-[#19171c]"
                    >
                      Apply for this Project
                    </label>
                    <textarea
                      id="apply-pitch"
                      rows={2}
                      value={applyNote}
                      onChange={(e) => setApplyNote(e.target.value)}
                      placeholder="Optional note: share your relevant skills, team members, or approach..."
                      className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3.5 py-2.5 text-[13px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[12px] text-[#6e6e73]">
                        Applying as{" "}
                        <strong className="text-[#19171c]">
                          {studentProfile.fullName}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleApply(selectedProblem)}
                        className="rounded-full bg-[#19171c] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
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
