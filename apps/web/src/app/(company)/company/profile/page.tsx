"use client";

import React from "react";
import Link from "next/link";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { CompanyProfileEditor } from "@/features/company/CompanyProfileEditor";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyProfilePage() {
  const { profile, updateProfile } = useCompanyWorkspace();

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <CompanyHeader profile={profile} />

      <main className="flex-1 mx-auto w-full max-w-[820px] px-4 sm:px-6 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Company Profile
            </p>
            <h1 className="mt-1 text-[30px] font-normal text-white">
              Organization Details &amp; Logo
            </h1>
          </div>
          <Link
            href="/company/dashboard"
            className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/[0.12]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="glass-surface rounded-2xl p-6 sm:p-8">
          <CompanyProfileEditor profile={profile} onSave={updateProfile} />
        </div>
      </main>
    </div>
  );
}
