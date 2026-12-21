"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { StudentPortalHeader } from "@/features/student/StudentPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES } from "@/features/company/types";

export default function StudentApplicationsPage() {
  const { hydrated, problems, setProblemStage } = useCompanyWorkspace();

  const submittedApplications = problems.filter((p) => p.completedStage >= 3);
  const openApplications = problems.filter((p) => p.completedStage === 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <StudentPortalHeader />

      <main className="mx-auto w-full max-w-[1128px] flex-1 px-4 py-8 sm:px-6">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Application Tracker
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Team Applications
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-white/75">
              Monitor problem statements your team has applied to and advance
              approved builds.
            </p>
          </div>

          <Link
            href="/student/recommendations"
            className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619]"
          >
            Browse Recommendations
          </Link>
        </section>

        {!hydrated ? (
          <div className="glass-surface rounded-2xl p-8 text-center text-[14px] text-white/75">
            Loading applications...
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active / Submitted Applications */}
            <section>
              <h2 className="mb-4 text-[22px] font-normal text-white">
                Active &amp; Assigned ({submittedApplications.length})
              </h2>

              {submittedApplications.length === 0 ? (
                <div className="glass-surface rounded-2xl p-6 text-[14px] text-white/75">
                  No team applications submitted yet. Apply to a mentor-endorsed
                  problem statement below or from the dashboard.
                </div>
              ) : (
                <div className="space-y-4">
                  {submittedApplications.map((ps) => {
                    const stage = PS_STAGES.find(
                      (s) => s.step === ps.completedStage
                    );
                    return (
                      <article
                        key={ps.id}
                        className="glass-surface rounded-2xl p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <p className="text-[12px] font-semibold text-[#ff6b2c]">
                              {ps.companyName}
                            </p>
                            <h3 className="mt-1 text-[20px] font-normal text-white">
                              {ps.title}
                            </h3>
                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-white/50">
                              <span>
                                Team:{" "}
                                <strong className="font-semibold text-white/75">
                                  {ps.assignedTeam ?? "Team Vertex"}
                                </strong>
                              </span>
                              {ps.assignedProfessor && (
                                <>
                                  <span>•</span>
                                  <span>Mentor: {ps.assignedProfessor}</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {ps.completedStage === 3 && (
                              <button
                                type="button"
                                onClick={() => setProblemStage(ps.id, 4)}
                                className="rounded-full bg-[#ff6b2c] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                              >
                                Start Building
                              </button>
                            )}
                            {ps.completedStage === 4 && (
                              <button
                                type="button"
                                onClick={() => setProblemStage(ps.id, 5)}
                                className="rounded-full bg-[#ff6b2c] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                              >
                                Mark Completed
                              </button>
                            )}
                            {ps.completedStage === 5 && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff6b2c] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                                <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                                Completed
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                          {PS_STAGES.map((s) => {
                            const done = s.step <= ps.completedStage;
                            return (
                              <span
                                key={s.step}
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                  done
                                    ? "border border-[#ff6b2c]/30 bg-[#ff6b2c]/15 text-white"
                                    : "border border-white/10 bg-white/[0.04] text-white/50"
                                }`}
                              >
                                {done && (
                                  <Check className="h-3 w-3 text-[#ff6b2c] stroke-[2.75]" />
                                )}
                                {s.shortLabel}
                              </span>
                            );
                          })}
                          {stage && (
                            <span className="ml-auto text-[12px] font-medium text-white/50">
                              Current: {stage.label}
                            </span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Open for Application (Stage 2) */}
            <section>
              <h2 className="mb-4 text-[22px] font-normal text-white">
                Open for Team Application ({openApplications.length})
              </h2>

              {openApplications.length === 0 ? (
                <div className="glass-surface rounded-2xl p-6 text-[14px] text-white/75">
                  No additional mentor-endorsed problem statements are waiting
                  for team assignment right now.
                </div>
              ) : (
                <div className="space-y-4">
                  {openApplications.map((ps) => (
                    <article
                      key={ps.id}
                      className="glass-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-semibold text-[#ff6b2c]">
                          {ps.companyName}
                        </p>
                        <h3 className="mt-0.5 text-[18px] font-normal text-white">
                          {ps.title}
                        </h3>
                        <p className="mt-1 text-[13px] text-white/50">
                          Mentor: {ps.assignedProfessor ?? "Faculty Mentor"}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setProblemStage(ps.id, 3, {
                            assignedTeam: "Team Vertex (4 Students)",
                          })
                        }
                        className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                      >
                        Apply &amp; Assign Team
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
