import React from "react";
import { Link } from "react-router-dom";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { useCompanyWorkspace } from "@/features/company/store";

export default function NewCompanyProblemPage() {
  const { profile } = useCompanyWorkspace();

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <CompanyHeader profile={profile} />
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-[#d7d7db] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(25,23,28,0.04)] md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Company Portal
            </p>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.04em] text-[#19171c]">
              Submit New Problem Statement
            </h1>
            <p className="mt-2 text-[14px] text-[#6e6e73]">
              Use the Company Dashboard to upload a problem statement with
              heading, description, and PDF brief.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/company/dashboard"
              className="inline-flex rounded-full bg-[#19171c] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2d2a32]"
            >
              Open Problem Submission Form
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
