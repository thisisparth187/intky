"use client";

import React, { use } from "react";
import Link from "next/link";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { ProblemProgressBar } from "@/features/company/ProblemProgressBar";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyProblemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { profile, problems, setProblemStage } = useCompanyWorkspace();
  const problem = problems.find((p) => p.id === id) ?? problems[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <CompanyHeader profile={profile} />
      <main className="flex-1 mx-auto w-full max-w-[960px] px-4 sm:px-6 py-8">
        <div className="mb-4">
          <Link
            href="/company/problems"
            className="text-[13px] font-semibold text-[#ff6b2c] hover:underline"
          >
            ← Back to Problems
          </Link>
        </div>

        {problem ? (
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              {problem.companyName} • ID {id}
            </p>
            <h1 className="mt-1 text-[28px] font-normal text-white">
              {problem.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
              {problem.description}
            </p>
            <ProblemProgressBar
              completedStage={problem.completedStage}
              onSelectStage={(stage) => setProblemStage(problem.id, stage)}
            />
          </div>
        ) : (
          <div className="glass-surface rounded-2xl p-8 text-center text-[14px] text-white/75">
            Problem statement not found.
          </div>
        )}
      </main>
    </div>
  );
}
