import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { StudentPortalHeader } from "@/features/student/StudentPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES } from "@/features/company/types";

export default function StudentApplicationsPage() {
  const { hydrated, problems, setProblemStage } = useCompanyWorkspace();

  const submittedApplications = problems.filter((p) => p.completedStage >= 3);
  const openApplications = problems.filter((p) => p.completedStage === 2);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <StudentPortalHeader />

      <main className="w-full flex-1 px-4 sm:px-6 lg:px-10 py-8">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Application Tracker
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Team Applications
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#6e6e73]">
              Monitor problem statements your team has applied to and advance
              approved builds.
            </p>
          </div>

          <Link
            to="/student/recommendations"
            className="rounded-full bg-[#19171c] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
          >
            Browse Recommendations
          </Link>
        </section>

        {!hydrated ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center text-[14px] text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            Loading applications...
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active / Submitted Applications */}
            <section>
              <h2 className="mb-4 font-display text-[22px] font-bold text-[#19171c]">
                Active &amp; Assigned ({submittedApplications.length})
              </h2>

              {submittedApplications.length === 0 ? (
                <div className="rounded-2xl border border-[#d7d7db] bg-white p-6 text-[14px] text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
                  No team applications submitted yet. Apply to a mentor-endorsed
                  problem statement below or from the dashboard.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {submittedApplications.map((ps) => {
                    const stage = PS_STAGES.find(
                      (s) => s.step === ps.completedStage
                    );
                    return (
                      <article
                        key={ps.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <p className="text-[12px] font-semibold text-[#7a40ed]">
                              {ps.companyName}
                            </p>
                            <h3 className="mt-1 font-display text-[20px] font-bold text-[#19171c]">
                              {ps.title}
                            </h3>
                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73]">
                              <span>
                                Team:{" "}
                                <strong className="font-semibold text-[#19171c]">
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
                                className="rounded-full bg-[#7a40ed] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
                              >
                                Start Building
                              </button>
                            )}
                            {ps.completedStage === 4 && (
                              <button
                                type="button"
                                onClick={() => setProblemStage(ps.id, 5)}
                                className="rounded-full bg-[#19171c] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
                              >
                                Mark Completed
                              </button>
                            )}
                            {ps.completedStage === 5 && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7a40ed] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                                <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                                Completed
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#f2f1f3] pt-3">
                          {PS_STAGES.map((s) => {
                            const done = s.step <= ps.completedStage;
                            return (
                              <span
                                key={s.step}
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                  done
                                    ? "border border-[#7a40ed]/30 bg-[#7a40ed]/10 text-[#7a40ed]"
                                    : "border border-[#d7d7db] bg-[#f5f5f5] text-[#97979b]"
                                }`}
                              >
                                {done && (
                                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                                    <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                                  </span>
                                )}
                                {s.shortLabel}
                              </span>
                            );
                          })}
                          {stage && (
                            <span className="ml-auto text-[12px] font-medium text-[#6e6e73]">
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
              <h2 className="mb-4 font-display text-[22px] font-bold text-[#19171c]">
                Open for Team Application ({openApplications.length})
              </h2>

              {openApplications.length === 0 ? (
                <div className="rounded-2xl border border-[#d7d7db] bg-white p-6 text-[14px] text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
                  No additional mentor-endorsed problem statements are waiting
                  for team assignment right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {openApplications.map((ps) => (
                    <article
                      key={ps.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
                    >
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#7a40ed]">
                          {ps.companyName}
                        </p>
                        <h3 className="mt-1 font-display text-[19px] font-bold text-[#19171c]">
                          {ps.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-[#6e6e73]">
                          Mentor: {ps.assignedProfessor ?? "Faculty Mentor"}
                        </p>
                      </div>

                      <div className="border-t border-[#f2f1f3] pt-3">
                        <button
                          type="button"
                          onClick={() =>
                            setProblemStage(ps.id, 3, {
                              assignedTeam: "Team Vertex (4 Students)",
                            })
                          }
                          className="rounded-full bg-[#19171c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
                        >
                          Apply &amp; Assign Team
                        </button>
                      </div>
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
