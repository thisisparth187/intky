import React from "react";
import { Link } from "react-router-dom";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyShortlistPage() {
  const { profile, problems } = useCompanyWorkspace();
  const staffed = problems.filter((p) => p.completedStage >= 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <CompanyHeader profile={profile} />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Company Portal
            </p>
            <h1 className="mt-1 text-[30px] font-bold tracking-[-0.04em] text-[#19171c]">
              Assigned Teams &amp; Shortlist
            </h1>
          </div>
          <Link
            to="/company/dashboard"
            className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[13px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {staffed.map((ps) => (
            <div
              key={ps.id}
              className="rounded-2xl border border-[#d7d7db] bg-white p-5 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
            >
              <span className="inline-flex items-center rounded-full bg-[#7a40ed]/10 px-2.5 py-0.5 text-[12px] font-semibold text-[#7a40ed]">
                {ps.assignedTeam || "Team Assigned"}
              </span>
              <h2 className="mt-2 text-[19px] font-bold tracking-[-0.03em] text-[#19171c]">
                {ps.title}
              </h2>
              <p className="mt-2 text-[13px] text-[#6e6e73]">
                Faculty Supervisor: {ps.assignedProfessor || "Assigned"}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
