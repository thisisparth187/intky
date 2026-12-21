import React from "react";
import { Link } from "react-router-dom";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { ProblemProgressBar } from "@/features/company/ProblemProgressBar";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyProblemsPage() {
  const { profile, problems, setProblemStage } = useCompanyWorkspace();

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
              All Problem Statements
            </h1>
          </div>
          <Link
            to="/company/dashboard"
            className="rounded-full bg-[#19171c] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
          >
            + Add New Problem
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {problems.map((ps) => (
            <div
              key={ps.id}
              className="flex flex-col justify-between rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
            >
              <div>
                <h2 className="text-[20px] font-bold tracking-[-0.03em] text-[#19171c]">
                  {ps.title}
                </h2>
                <p className="mt-2 text-[14px] text-[#6e6e73]">{ps.description}</p>
              </div>
              <ProblemProgressBar
                completedStage={ps.completedStage}
                onSelectStage={(stage) => setProblemStage(ps.id, stage)}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
