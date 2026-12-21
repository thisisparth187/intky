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
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#19171c]">
      <CompanyHeader
        profile={profile}
        onOpenProfileModal={() => setProfileModalOpen(true)}
      />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-8">
        {/* Top Overview Banner */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#f5ff63] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#19171c]">
              Company Workspace
            </span>
            <h1 className="mt-2.5 text-[30px] sm:text-[36px] font-bold tracking-[-0.04em] leading-[1.1] text-[#19171c]">
              Problem Statements &amp; Progress
            </h1>
            <p className="mt-1.5 text-[15px] text-[#6e6e73]">
              Publish engineering challenges with heading, description, and PDF
              briefs, and monitor delivery across all 5 milestones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] px-4 py-2.5 text-center">
              <p className="text-[20px] font-bold text-[#19171c]">
                {problems.length}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">Total PS</p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] px-4 py-2.5 text-center">
              <p className="text-[20px] font-bold text-[#7a40ed]">
                {activeCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">Active</p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] px-4 py-2.5 text-center">
              <p className="text-[20px] font-bold text-[#19171c]">
                {completedCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">Completed</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Add Problem Statement + Professor Bio Data Validation */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
          <section className="rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#19171c]">
              Add Problem Statement
            </h2>
            <p className="mt-1 text-[13px] text-[#6e6e73]">
              Provide a clear heading, detailed description, and optionally
              attach a Problem Statement PDF.
            </p>

            {formError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700"
              >
                {formError}
              </div>
            )}

            {formSuccess && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-[#7a40ed]/25 bg-[#7a40ed]/10 px-3.5 py-2.5 text-[13px] font-medium text-[#19171c]"
              >
                {formSuccess}
              </div>
            )}

            <form onSubmit={handleCreateProblem} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="ps-heading"
                  className="block text-[13px] font-semibold text-[#19171c] mb-1"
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
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3.5 py-2.5 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7a40ed]"
                />
              </div>

              <div>
                <label
                  htmlFor="ps-description"
                  className="block text-[13px] font-semibold text-[#19171c] mb-1"
                >
                  Description
                </label>
                <textarea
                  id="ps-description"
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the engineering context, goals, constraints, and expected deliverables..."
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3.5 py-2.5 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7a40ed]"
                />
              </div>

              {/* PDF Upload Box */}
              <div>
                <label className="block text-[13px] font-semibold text-[#19171c] mb-1">
                  Problem Statement PDF (Optional)
                </label>

                {!pdfFile ? (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#d7d7db] bg-[#f5f5f5] px-4 py-5 text-center transition-colors hover:border-[#7a40ed] hover:bg-[#7a40ed]/5">
                    <Upload className="h-5 w-5 text-[#7a40ed] mb-1.5" />
                    <span className="text-[13px] font-semibold text-[#19171c]">
                      Click to upload Problem Statement PDF
                    </span>
                    <span className="mt-0.5 text-[11px] text-[#6e6e73]">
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
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#d7d7db] bg-[#f5f5f5] px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-4 w-4 shrink-0 text-[#7a40ed]" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-[#19171c]">
                          {pdfFile.name}
                        </p>
                        <p className="text-[11px] text-[#6e6e73]">
                          {pdfFile.sizeLabel}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPdfFile(null)}
                      aria-label="Remove PDF"
                      className="rounded-full p-1 text-[#6e6e73] transition-colors hover:bg-[#e5e4e7] hover:text-[#19171c] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#19171c] py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
              >
                Upload Problem Statement
              </button>
            </form>
          </section>

          {/* Professor Bio Data Validation & Skill-Based Assignment */}
          <section className="rounded-2xl border border-[#d7d7db] bg-white p-6 space-y-4 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7a40ed]">
                  Faculty Verification
                </p>
                <h2 className="mt-0.5 text-[20px] font-bold tracking-[-0.03em] text-[#19171c]">
                  Professor Bio Data
                </h2>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  professorBio.validationStatus === "validated"
                    ? "bg-[#7a40ed]/10 text-[#7a40ed]"
                    : "bg-[#f5ff63] text-[#19171c]"
                }`}
              >
                {professorBio.validationStatus === "validated" ? (
                  <>
                    <Check className="h-3 w-3 text-[#7a40ed]" />
                    Validated
                  </>
                ) : (
                  "Pending Validation"
                )}
              </span>
            </div>

            <div className="rounded-xl border border-[#d7d7db] bg-[#f5f5f5] p-4 space-y-2">
              <p className="text-[15px] font-semibold text-[#19171c]">
                {professorBio.fullName}
              </p>
              <p className="text-[12px] text-[#6e6e73]">
                {professorBio.title} • {professorBio.department} •{" "}
                {professorBio.university}
              </p>
              <p className="text-[13px] leading-relaxed text-[#19171c]/80">
                {professorBio.bio}
              </p>

              {professorBio.bioDataPdfName && (
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7d7db] bg-white px-3 py-1 text-[11px] font-medium text-[#19171c]">
                    <FileText className="h-3 w-3 text-[#7a40ed]" />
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
                    className="rounded-full border border-[#d7d7db] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#19171c]"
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
                  className="w-full rounded-full bg-[#7a40ed] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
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
                  className="w-full rounded-full border border-[#d7d7db] bg-[#f2f1f3] py-2 text-[12px] font-semibold text-[#6e6e73] transition-colors hover:bg-[#e5e4e7] hover:text-[#19171c] cursor-pointer"
                >
                  Validated by {professorBio.validatedBy || profile.companyName} (Click to Reset)
                </button>
              )}
            </div>

            {/* Skill-Based Assignment to Unassigned PS */}
            {professorBio.validationStatus === "validated" &&
              problems.some((p) => p.completedStage < 2) && (
                <div className="border-t border-[#d7d7db] pt-3 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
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
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#d7d7db] bg-[#f5f5f5] px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-[#19171c]">
                              {ps.title}
                            </p>
                            <p className="text-[11px] font-medium text-[#7a40ed]">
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
                            className="shrink-0 rounded-full bg-[#7a40ed] px-3.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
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
          <section className="lg:col-span-7 xl:col-span-8 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#19171c]">
                Uploaded Problem Statements ({problems.length})
              </h2>
              <span className="text-[12px] text-[#6e6e73]">
                Click any milestone step to update status
              </span>
            </div>

            {problems.length === 0 ? (
              <div className="rounded-2xl border border-[#d7d7db] bg-[#f5f5f5] p-8 text-center">
                <p className="text-[15px] text-[#6e6e73]">
                  No problem statements uploaded yet. Add your first challenge
                  on the left.
                </p>
              </div>
            ) : (
              problems.map((ps) => (
                <article
                  key={ps.id}
                  className="rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73] mb-1">
                        <span className="font-semibold text-[#7a40ed]">
                          {ps.companyName}
                        </span>
                        <span>•</span>
                        <span>Uploaded {ps.createdAt}</span>
                      </div>
                      <h3 className="text-[21px] font-bold tracking-[-0.03em] leading-snug text-[#19171c]">
                        {ps.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProblem(ps.id)}
                      className="text-[12px] font-medium text-[#6e6e73] transition-colors hover:text-red-600 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#6e6e73]">
                    {ps.description}
                  </p>

                  {/* Metadata / PDF / Assignment Chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {ps.pdfName && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-3 py-1 text-[12px] font-medium text-[#19171c]">
                        <FileText className="h-3.5 w-3.5 text-[#7a40ed]" />
                        {ps.pdfDataUrl ? (
                          <a
                            href={ps.pdfDataUrl}
                            download={ps.pdfName}
                            className="hover:underline"
                          >
                            {ps.pdfName}
                          </a>
                        ) : (
                          <span>{ps.pdfName}</span>
                        )}
                        {ps.pdfSizeLabel && (
                          <span className="text-[#6e6e73]">
                            ({ps.pdfSizeLabel})
                          </span>
                        )}
                      </span>
                    )}

                    {ps.assignedProfessor && (
                      <span className="inline-flex items-center rounded-full border border-[#d7d7db] bg-[#f5f5f5] px-3 py-1 text-[12px] font-medium text-[#19171c]">
                        Professor: {ps.assignedProfessor}
                      </span>
                    )}

                    {ps.assignedTeam && (
                      <span className="inline-flex items-center rounded-full bg-[#7a40ed]/10 px-3 py-1 text-[12px] font-semibold text-[#7a40ed]">
                        Team: {ps.assignedTeam}
                      </span>
                    )}
                  </div>

                  {ps.teamMembers && ps.teamMembers.length > 0 && (
                    <div className="mt-3 rounded-xl border border-[#d7d7db] bg-[#f5f5f5] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-1.5">
                        Sectioned Student Team
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {ps.teamMembers.map((member) => (
                          <span
                            key={member.email}
                            className="rounded-full border border-[#d7d7db] bg-white px-2.5 py-0.5 text-[11px] text-[#19171c]"
                          >
                            <strong className="text-[#7a40ed]">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#19171c]/40 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Company Profile"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#d7d7db] pb-3">
              <div>
                <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#19171c]">
                  Company Profile &amp; Branding
                </h2>
                <p className="text-[13px] text-[#6e6e73]">
                  Update your company logo, address, and contact details.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-[#6e6e73] transition-colors hover:bg-[#f2f1f3] hover:text-[#19171c] cursor-pointer"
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
