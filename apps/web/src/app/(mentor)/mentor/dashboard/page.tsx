import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, FileText } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";
import {
  computeProfessorSkillMatch,
  useMentorWorkspace,
} from "@/features/mentor/store";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES } from "@/features/company/types";

export default function MentorDashboardPage() {
  const { hydrated, problems } = useCompanyWorkspace();
  const { bioData } = useMentorWorkspace();

  const isValidated = bioData.validationStatus === "validated";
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
              Select a problem statement to view full details, accept
              skill-matched assignments, review student applications, and build
              sectioned teams.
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

        {/* Minimal Problem Statements List */}
        {!hydrated ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            Loading problem statements...
          </div>
        ) : problems.length === 0 ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            No problem statements available right now.
          </div>
        ) : (
          <section aria-label="Problem statements">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {problems.map((ps) => {
                const { matchPercent } = computeProfessorSkillMatch(
                  bioData.skills,
                  ps.title,
                  ps.description
                );
                const isAssigned = ps.completedStage >= 2;
                const currentStage = PS_STAGES.find(
                  (s) => s.step === ps.completedStage
                );

                return (
                  <Link
                    key={ps.id}
                    to={`/mentor/problems/${ps.id}`}
                    className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#d7d7db] bg-white p-5 shadow-[0_2px_12px_rgba(25,23,28,0.04)] transition-all hover:border-[#7a40ed] hover:shadow-[0_6px_24px_rgba(122,64,237,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7a40ed]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                        <span className="truncate font-semibold text-[#7a40ed]">
                          {ps.companyName}
                        </span>
                        <span className="shrink-0 rounded-full bg-[#f5ff63] px-2.5 py-0.5 text-[11px] font-semibold text-[#19171c]">
                          {matchPercent}% Match
                        </span>
                      </div>

                      <h2 className="font-display text-[19px] font-bold leading-snug text-[#19171c] group-hover:text-[#7a40ed] transition-colors">
                        {ps.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f2f1f3] pt-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          isAssigned
                            ? "border border-[#7a40ed]/30 bg-[#7a40ed]/10 text-[#7a40ed]"
                            : isValidated
                              ? "border border-[#d7d7db] bg-[#f2f1f3] text-[#19171c]"
                              : "border border-[#d7d7db] bg-[#f5f5f5] text-[#6e6e73]"
                        }`}
                      >
                        {isAssigned && (
                          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                            <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                          </span>
                        )}
                        {currentStage?.shortLabel ?? "PS Uploaded"}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#6e6e73] group-hover:text-[#7a40ed] transition-colors">
                        Open
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
