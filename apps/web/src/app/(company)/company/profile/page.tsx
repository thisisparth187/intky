import React from "react";
import { Link } from "react-router-dom";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { CompanyProfileEditor } from "@/features/company/CompanyProfileEditor";
import { useCompanyWorkspace } from "@/features/company/store";

export default function CompanyProfilePage() {
  const { profile, updateProfile } = useCompanyWorkspace();

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <CompanyHeader profile={profile} />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Company Profile
            </p>
            <h1 className="mt-1 text-[30px] font-bold tracking-[-0.04em] text-[#19171c]">
              Organization Details &amp; Logo
            </h1>
          </div>
          <Link
            to="/company/dashboard"
            className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[13px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="rounded-2xl border border-[#d7d7db] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
          <CompanyProfileEditor profile={profile} onSave={updateProfile} />
        </div>
      </main>
    </div>
  );
}
