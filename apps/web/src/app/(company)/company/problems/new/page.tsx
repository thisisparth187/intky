"use client";

import React from "react";
import Link from "next/link";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { useCompanyWorkspace } from "@/features/company/store";

export default function NewCompanyProblemPage() {
  const { profile } = useCompanyWorkspace();

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <CompanyHeader profile={profile} />
      <main className="flex-1 mx-auto w-full max-w-[820px] px-4 sm:px-6 py-8">
        <div className="glass-surface rounded-2xl p-6 sm:p-8">
          <h1 className="text-[28px] font-normal text-white">
            Submit New Problem Statement
          </h1>
          <p className="mt-2 text-[14px] text-white/75">
            Use the Company Dashboard to upload a problem statement with
            heading, description, and PDF brief.
          </p>
          <div className="mt-5">
            <Link
              href="/company/dashboard"
              className="inline-flex rounded-full bg-[#ff6b2c] px-5 py-2 text-[14px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)] transition-colors hover:bg-[#e55619]"
            >
              Open Problem Submission Form
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
