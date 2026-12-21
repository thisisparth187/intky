"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES, type PSStageNumber } from "@/features/company/types";

export default function MentorTeamsPage() {
  const { problems, setProblemStage } = useCompanyWorkspace();
  const mentoredProblems = problems.filter((ps) => ps.completedStage >= 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <ProfessorPortalHeader />

      <main className="mx-auto w-full max-w-[1128px] flex-1 px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Professor &amp; Mentor Portal
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Mentored Student Teams
            </h1>
            <p className="mt-1.5 text-[15px] text-white/75">
              Track active student engineering cohorts under your supervision
              and update delivery milestones.
            </p>
          </div>

          <Link
            href="/mentor/dashboard"
            className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            View All Problem Statements
          </Link>
        </div>

        {mentoredProblems.length === 0 ? (
          <div className="glass-surface rounded-2xl p-8 text-center">
            <h2 className="text-[20px] font-normal text-white">
              No active mentored projects yet
            </h2>
            <p className="mt-1.5 text-[14px] text-white/75">
              Assign yourself to a company problem statement from the Dashboard
              to begin mentoring a student cohort.
            </p>
            <Link
              href="/mentor/dashboard"
              className="mt-5 inline-block rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619]"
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
                  className="glass-surface rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-3xl">
                      <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-white/50">
                        <span className="font-semibold text-[#ff6b2c]">
                          {ps.assignedTeam || "Awaiting Team Match"}
                        </span>
                        <span>•</span>
                        <span>{ps.companyName}</span>
                        <span>•</span>
                        <span>
                          Supervisor: {ps.assignedProfessor || "Dr. Ananya Sharma"}
                        </span>
                      </div>
                      <h2 className="text-[21px] font-normal text-white">
                        {ps.title}
                      </h2>
                      <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                        {ps.description}
                      </p>
                    </div>

                    {nextStage && nextStageMeta ? (
                      <button
                        type="button"
                        onClick={() => setProblemStage(ps.id, nextStage)}
                        className="shrink-0 rounded-full bg-[#ff6b2c] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                      >
                        Advance to: {nextStageMeta.shortLabel}
                      </button>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6b2c] text-white">
                          <Check className="h-3 w-3 stroke-[2.75]" />
                        </span>
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Compact 5-Stage Milestone Strip */}
                  <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:grid-cols-5">
                    {PS_STAGES.map((stage) => {
                      const done = stage.step <= ps.completedStage;
                      return (
                        <div
                          key={stage.step}
                          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                              done
                                ? "bg-[#ff6b2c] text-white"
                                : "bg-white/10 text-white/50"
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
                                ? "font-semibold text-white"
                                : "text-white/50"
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
