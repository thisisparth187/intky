"use client";

import React from "react";
import Link from "next/link";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyShortlistPage() {
  const { profile, problems } = useCompanyWorkspace();
  const staffed = problems.filter((p) => p.completedStage >= 3);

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
              Assigned Teams &amp; Shortlist
            </h1>
          </div>
          <Link
            href="/company/dashboard"
            className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/[0.12]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {staffed.map((ps) => (
            <div
              key={ps.id}
              className="glass-surface rounded-2xl p-5"
            >
              <p className="text-[12px] font-semibold text-[#ff6b2c]">
                {ps.assignedTeam || "Team Assigned"}
              </p>
              <h2 className="mt-1 text-[19px] font-normal text-white">
                {ps.title}
              </h2>
              <p className="mt-2 text-[13px] text-white/50">
                Faculty Supervisor: {ps.assignedProfessor || "Assigned"}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
