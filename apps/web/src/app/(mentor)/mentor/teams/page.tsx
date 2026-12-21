import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES, type PSStageNumber } from "@/features/company/types";

export default function MentorTeamsPage() {
  const { problems, setProblemStage } = useCompanyWorkspace();
  const mentoredProblems = problems.filter((ps) => ps.completedStage >= 2);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <ProfessorPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Professor &amp; Mentor Portal
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Mentored Student Teams
            </h1>
            <p className="mt-1.5 text-[15px] text-[#6e6e73]">
              Track active student engineering cohorts under your supervision
              and update delivery milestones.
            </p>
          </div>

          <Link
            to="/mentor/dashboard"
            className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[13px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
          >
            View All Problem Statements
          </Link>
        </div>

        {mentoredProblems.length === 0 ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <h2 className="font-display text-[20px] font-bold text-[#19171c]">
              No active mentored projects yet
            </h2>
            <p className="mt-1.5 text-[14px] text-[#6e6e73]">
              Assign yourself to a company problem statement from the Dashboard
              to begin mentoring a student cohort.
            </p>
            <Link
              to="/mentor/dashboard"
              className="mt-5 inline-block rounded-full bg-[#19171c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {mentoredProblems.map((ps) => {
              const nextStage =
                ps.completedStage < 5
                  ? ((ps.completedStage + 1) as PSStageNumber)
                  : null;
              const nextStageMeta = nextStage
                ? PS_STAGES.find((s) => s.step === nextStage)
                : null;

              return (
                <article
                  key={ps.id}
                  className="rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73]">
                        <span className="font-semibold text-[#7a40ed]">
                          {ps.assignedTeam || "Awaiting Team Match"}
                        </span>
                        <span>•</span>
                        <span>{ps.companyName}</span>
                        <span>•</span>
                        <span>
                          Supervisor: {ps.assignedProfessor || "Dr. Ananya Sharma"}
                        </span>
                      </div>
                      <h2 className="font-display text-[21px] font-bold text-[#19171c]">
                        {ps.title}
                      </h2>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73]">
                        {ps.description}
                      </p>
                    </div>

                    {nextStage && nextStageMeta ? (
                      <button
                        type="button"
                        onClick={() => setProblemStage(ps.id, nextStage)}
                        className="shrink-0 rounded-full bg-[#7a40ed] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
                      >
                        Advance to: {nextStageMeta.shortLabel}
                      </button>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#7a40ed]">
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                          <Check className="h-3 w-3 stroke-[2.75]" />
                        </span>
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Compact 5-Stage Milestone Strip */}
                  <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-[#d7d7db] bg-[#f5f5f5] p-3 sm:grid-cols-5">
                    {PS_STAGES.map((stage) => {
                      const done = stage.step <= ps.completedStage;
                      return (
                        <div
                          key={stage.step}
                          className="flex items-center gap-2 rounded-lg border border-[#d7d7db] bg-white px-3 py-2"
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                              done
                                ? "bg-[#7a40ed] text-white"
                                : "bg-[#f2f1f3] text-[#97979b]"
                            }`}
                          >
                            {done ? (
                              <Check className="h-3 w-3 stroke-[2.75]" />
                            ) : (
                              stage.step
                            )}
                          </span>
                          <span
                            className={`text-[12px] leading-tight ${
                              done
                                ? "font-semibold text-[#19171c]"
                                : "text-[#6e6e73]"
                            }`}
                          >
                            {stage.shortLabel}
                          </span>
                        </div>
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
