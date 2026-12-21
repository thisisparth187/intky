import React from "react";
import { Link, useParams } from "react-router-dom";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { ProblemProgressBar } from "@/features/company/ProblemProgressBar";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyProblemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { profile, problems, setProblemStage } = useCompanyWorkspace();
  const problem = problems.find((p) => p.id === id) ?? problems[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <CompanyHeader profile={profile} />
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8">
        <div className="mb-4">
          <Link
            to="/company/problems"
            className="text-[13px] font-semibold text-[#7a40ed] hover:underline"
          >
            ← Back to Problems
          </Link>
        </div>

        {problem ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              {problem.companyName} • ID {id}
            </p>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.04em] text-[#19171c]">
              {problem.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#6e6e73]">
              {problem.description}
            </p>
            <ProblemProgressBar
              completedStage={problem.completedStage}
              onSelectStage={(stage) => setProblemStage(problem.id, stage)}
            />
          </div>
        ) : (
          <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-8 text-center text-[14px] text-[#6e6e73]">
            Problem statement not found.
          </div>
        )}
      </main>
    </div>
  );
}
