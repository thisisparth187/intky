"use client";

import React, { useState } from "react";
import { Check, FileText, Upload, X } from "lucide-react";
import { CompanyHeader } from "@/features/company/CompanyHeader";
import { CompanyProfileEditor } from "@/features/company/CompanyProfileEditor";
import { ProblemProgressBar } from "@/features/company/ProblemProgressBar";
import { useCompanyWorkspace } from "@/features/company/store";
import type { PSStageNumber } from "@/features/company/types";
import {
  computeProfessorSkillMatch,
  useMentorWorkspace,
} from "@/features/mentor/store";

export default function CompanyDashboardPage() {
  const {
    profile,
    problems,
    updateProfile,
    addProblem,
    setProblemStage,
    removeProblem,
  } = useCompanyWorkspace();
  const { bioData: professorBio, validateBioData } = useMentorWorkspace();

  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [pdfFile, setPdfFile] = useState<{
    name: string;
    sizeLabel: string;
    dataUrl: string | null;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  function handlePdfSelect(e: React.ChangeEvent<HTMLInputElement>) {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setFormError("Only PDF files (.pdf) are supported.");
      return;
    }

    const kb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;

    // Read small PDFs (< 1.5 MB) for inline download/preview
    if (file.size <= 1.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        setPdfFile({
          name: file.name,
          sizeLabel,
          dataUrl: typeof reader.result === "string" ? reader.result : null,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setPdfFile({
        name: file.name,
        sizeLabel,
        dataUrl: null,
      });
    }
  }

  function handleCreateProblem(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const trimmedTitle = heading.trim();
    const trimmedDesc = description.trim();

    if (trimmedTitle.length < 3) {
      setFormError("Please enter a problem statement heading (at least 3 characters).");
      return;
    }

    if (trimmedDesc.length < 15 && !pdfFile) {
      setFormError(
        "Please enter a description (at least 15 characters) or attach a Problem Statement PDF."
      );
      return;
    }

    addProblem({
      title: trimmedTitle,
      description:
        trimmedDesc ||
        `Problem statement uploaded via PDF (${pdfFile?.name ?? "document.pdf"}).`,
      pdfName: pdfFile?.name ?? null,
      pdfSizeLabel: pdfFile?.sizeLabel ?? null,
      pdfDataUrl: pdfFile?.dataUrl ?? null,
    });

    setHeading("");
    setDescription("");
    setPdfFile(null);
    setFormSuccess(
      "Problem statement uploaded. Stage 1 (Problem statement uploaded) is marked complete."
    );
  }

  const completedCount = problems.filter((p) => p.completedStage === 5).length;
  const activeCount = problems.filter((p) => p.completedStage < 5).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <CompanyHeader
        profile={profile}
        onOpenProfileModal={() => setProfileModalOpen(true)}
      />

      <main className="flex-1 mx-auto w-full max-w-[1128px] px-4 sm:px-6 py-8">
        {/* Top Overview Banner */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Company Workspace
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Problem Statements &amp; Progress
            </h1>
            <p className="mt-1.5 text-[15px] text-white/75">
              Publish engineering challenges with heading, description, and PDF
              briefs, and monitor delivery across all 5 milestones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="glass-surface rounded-2xl px-4 py-2.5 text-center">
              <p className="text-[20px] font-semibold text-white">
                {problems.length}
              </p>
              <p className="text-[11px] font-medium text-white/50">Total PS</p>
            </div>
            <div className="glass-surface rounded-2xl px-4 py-2.5 text-center">
              <p className="text-[20px] font-semibold text-[#ff6b2c]">
                {activeCount}
              </p>
              <p className="text-[11px] font-medium text-white/50">Active</p>
            </div>
            <div className="glass-surface rounded-2xl px-4 py-2.5 text-center">
              <p className="text-[20px] font-semibold text-white">
                {completedCount}
              </p>
              <p className="text-[11px] font-medium text-white/50">Completed</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Add Problem Statement + Professor Bio Data Validation */}
          <div className="lg:col-span-5 space-y-6">
          <section className="glass-surface rounded-2xl p-6">
            <h2 className="text-[22px] font-normal text-white">
              Add Problem Statement
            </h2>
            <p className="mt-1 text-[13px] text-white/75">
              Provide a clear heading, detailed description, and optionally
              attach a Problem Statement PDF.
            </p>

            {formError && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[13px] font-medium text-red-300"
              >
                {formError}
              </div>
            )}

            {formSuccess && (
              <div
                role="status"
                className="mt-4 rounded-lg border border-[#ff6b2c]/35 bg-[#ff6b2c]/10 px-3.5 py-2.5 text-[13px] font-medium text-white"
              >
                {formSuccess}
              </div>
            )}

            <form onSubmit={handleCreateProblem} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="ps-heading"
                  className="block text-[13px] font-semibold text-white/75 mb-1"
                >
                  Problem Statement Heading
                </label>
                <input
                  id="ps-heading"
                  type="text"
                  required
                  value={heading}
                  onChange={(e) => setHeading(e.target.value)}
                  placeholder="e.g., Automated Defect Detection on Assembly Line"
                  className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
                />
              </div>

              <div>
                <label
                  htmlFor="ps-description"
                  className="block text-[13px] font-semibold text-white/75 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="ps-description"
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the engineering context, goals, constraints, and expected deliverables..."
                  className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:bg-white/[0.07] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
                />
              </div>

              {/* PDF Upload Box */}
              <div>
                <label className="block text-[13px] font-semibold text-white/75 mb-1">
                  Problem Statement PDF (Optional)
                </label>

                {!pdfFile ? (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.03] px-4 py-5 text-center transition-colors hover:border-[#ff6b2c]/70 hover:bg-white/[0.06]">
                    <Upload className="h-5 w-5 text-[#ff6b2c] mb-1.5" />
                    <span className="text-[13px] font-semibold text-white">
                      Click to upload Problem Statement PDF
                    </span>
                    <span className="mt-0.5 text-[11px] text-white/50">
                      PDF documents supported (.pdf)
                    </span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handlePdfSelect}
                      className="sr-only"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-4 w-4 shrink-0 text-[#ff6b2c]" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-white">
                          {pdfFile.name}
                        </p>
                        <p className="text-[11px] text-white/50">
                          {pdfFile.sizeLabel}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPdfFile(null)}
                      aria-label="Remove PDF"
                      className="rounded-full p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#ff6b2c] py-2.5 text-[15px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.28)] transition-colors hover:bg-[#e55619] cursor-pointer"
              >
                Upload Problem Statement
              </button>
            </form>
          </section>

          {/* Professor Bio Data Validation & Skill-Based Assignment */}
          <section className="glass-surface rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
                  Faculty Verification
                </p>
                <h2 className="mt-0.5 text-[20px] font-normal text-white">
                  Professor Bio Data
                </h2>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  professorBio.validationStatus === "validated"
                    ? "bg-[#ff6b2c]/20 border border-[#ff6b2c]/45 text-white"
                    : "border border-white/15 bg-white/[0.05] text-white/75"
                }`}
              >
                {professorBio.validationStatus === "validated" ? (
                  <>
                    <Check className="h-3 w-3 text-[#ff6b2c]" />
                    Validated
                  </>
                ) : (
                  "Pending Validation"
                )}
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
              <p className="text-[15px] font-semibold text-white">
                {professorBio.fullName}
              </p>
              <p className="text-[12px] text-white/60">
                {professorBio.title} • {professorBio.department} •{" "}
                {professorBio.university}
              </p>
              <p className="text-[13px] leading-relaxed text-white/75">
                {professorBio.bio}
              </p>

              {professorBio.bioDataPdfName && (
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-white/85">
                    <FileText className="h-3 w-3 text-[#ff6b2c]" />
                    {professorBio.bioDataPdfDataUrl ? (
                      <a
                        href={professorBio.bioDataPdfDataUrl}
                        download={professorBio.bioDataPdfName}
                        className="hover:underline"
                      >
                        {professorBio.bioDataPdfName}
                      </a>
                    ) : (
                      <span>{professorBio.bioDataPdfName}</span>
                    )}
                  </span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-1.5">
                {professorBio.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Validation Action */}
            <div className="flex flex-wrap gap-2">
              {professorBio.validationStatus !== "validated" ? (
                <button
                  type="button"
                  onClick={() =>
                    validateBioData(
                      profile.companyName || "Company Partner",
                      "validated"
                    )
                  }
                  className="w-full rounded-full bg-[#ff6b2c] py-2.5 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.3)] hover:bg-[#e55619] cursor-pointer"
                >
                  Validate Professor Bio Data ✓
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    validateBioData(
                      profile.companyName || "Company Partner",
                      "pending"
                    )
                  }
                  className="w-full rounded-full border border-white/15 bg-white/[0.05] py-2 text-[12px] font-semibold text-white/75 hover:text-white cursor-pointer"
                >
                  Validated by {professorBio.validatedBy || profile.companyName} (Click to Reset)
                </button>
              )}
            </div>

            {/* Skill-Based Assignment to Unassigned PS */}
            {professorBio.validationStatus === "validated" &&
              problems.some((p) => p.completedStage < 2) && (
                <div className="border-t border-white/10 pt-3 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Assign by Matched Skills
                  </p>
                  {problems
                    .filter((p) => p.completedStage < 2)
                    .map((ps) => {
                      const match = computeProfessorSkillMatch(
                        professorBio.skills,
                        ps.title,
                        ps.description
                      );
                      return (
                        <div
                          key={ps.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-white">
                              {ps.title}
                            </p>
                            <p className="text-[11px] text-[#ff6b2c]">
                              {match.matchPercent}% match ({match.matchedSkills.slice(0, 3).join(", ")})
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setProblemStage(ps.id, 2, {
                                assignedProfessor: professorBio.fullName,
                              })
                            }
                            className="shrink-0 rounded-full bg-[#ff6b2c] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#e55619] cursor-pointer"
                          >
                            Assign
                          </button>
                        </div>
                      );
                    })}
                </div>
              )}
          </section>
          </div>

          {/* Right: Uploaded Problem Statements + 5-Stage Progress Bars */}
          <section className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[22px] font-normal text-white">
                Uploaded Problem Statements ({problems.length})
              </h2>
              <span className="text-[12px] text-white/50">
                Click any milestone step to update status
              </span>
            </div>

            {problems.length === 0 ? (
              <div className="glass-surface rounded-2xl p-8 text-center">
                <p className="text-[15px] text-white/75">
                  No problem statements uploaded yet. Add your first challenge
                  on the left.
                </p>
              </div>
            ) : (
              problems.map((ps) => (
                <article
                  key={ps.id}
                  className="glass-surface rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/50 mb-1">
                        <span className="font-semibold text-[#ff6b2c]">
                          {ps.companyName}
                        </span>
                        <span>•</span>
                        <span>Uploaded {ps.createdAt}</span>
                      </div>
                      <h3 className="text-[21px] font-normal leading-snug text-white">
                        {ps.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProblem(ps.id)}
                      className="text-[12px] font-medium text-white/50 transition-colors hover:text-red-400 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/75">
                    {ps.description}
                  </p>

                  {/* Metadata / PDF / Assignment Chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {ps.pdfName && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-medium text-white/75">
                        <FileText className="h-3.5 w-3.5 text-[#ff6b2c]" />
                        {ps.pdfDataUrl ? (
                          <a
                            href={ps.pdfDataUrl}
                            download={ps.pdfName}
                            className="hover:text-white hover:underline"
                          >
                            {ps.pdfName}
                          </a>
                        ) : (
                          <span>{ps.pdfName}</span>
                        )}
                        {ps.pdfSizeLabel && (
                          <span className="text-white/50">
                            ({ps.pdfSizeLabel})
                          </span>
                        )}
                      </span>
                    )}

                    {ps.assignedProfessor && (
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-white/75">
                        Professor: {ps.assignedProfessor}
                      </span>
                    )}

                    {ps.assignedTeam && (
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-white/75">
                        Team: {ps.assignedTeam}
                      </span>
                    )}
                  </div>

                  {ps.teamMembers && ps.teamMembers.length > 0 && (
                    <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-1.5">
                        Sectioned Student Team
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {ps.teamMembers.map((member) => (
                          <span
                            key={member.email}
                            className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-white/85"
                          >
                            <strong className="text-[#ff6b2c]">
                              {member.section}:
                            </strong>{" "}
                            {member.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5-Stage Ticked Progress Bar */}
                  <ProblemProgressBar
                    completedStage={ps.completedStage}
                    onSelectStage={(stage: PSStageNumber) =>
                      setProblemStage(ps.id, stage)
                    }
                  />
                </article>
              ))
            )}
          </section>
        </div>
      </main>

      {/* Quick Company Profile Modal triggered from Top-Right Header */}
      {profileModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Company Profile"
        >
          <div className="glass-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#141414]/90 p-6">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h2 className="text-[22px] font-normal text-white">
                  Company Profile &amp; Branding
                </h2>
                <p className="text-[13px] text-white/75">
                  Update your company logo, address, and contact details.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <CompanyProfileEditor
              profile={profile}
              onSave={(next) => updateProfile(next)}
              onClose={() => setProfileModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
