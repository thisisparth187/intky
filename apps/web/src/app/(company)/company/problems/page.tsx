"use client";

import React from "react";
import Link from "next/link";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { ProblemProgressBar } from "@/features/company/ProblemProgressBar";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyProblemsPage() {
  const { profile, problems, setProblemStage } = useCompanyWorkspace();

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <CompanyHeader profile={profile} />

      <main className="flex-1 mx-auto w-full max-w-[1128px] px-4 sm:px-6 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Company Portal
            </p>
            <h1 className="mt-1 text-[30px] font-normal text-white">
              All Problem Statements
            </h1>
          </div>
          <Link
            href="/company/dashboard"
            className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[14px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)] transition-colors hover:bg-[#e55619]"
          >
            + Add New Problem
          </Link>
        </div>

        <div className="space-y-5">
          {problems.map((ps) => (
            <div
              key={ps.id}
              className="glass-surface rounded-2xl p-6"
            >
              <h2 className="text-[20px] font-normal text-white">
                {ps.title}
              </h2>
              <p className="mt-2 text-[14px] text-white/75">{ps.description}</p>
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
