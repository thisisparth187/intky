"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, FileText, Upload, X } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";
import {
  DEFAULT_PROFESSOR_BIODATA,
  useMentorWorkspace,
  type ProfessorBioData,
} from "@/features/mentor/store";

export default function MentorProfilePage() {
  const { bioData, updateBioData } = useMentorWorkspace();
  const [form, setForm] = useState<ProfessorBioData>(DEFAULT_PROFESSOR_BIODATA);
  const [newSkill, setNewSkill] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  useEffect(() => {
    setForm(bioData);
  }, [bioData]);

  function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    setPdfError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setPdfError("Please upload a PDF file (.pdf) for your Bio Data.");
      return;
    }

    const kb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;

    if (file.size <= 1.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) => ({
          ...prev,
          bioDataPdfName: file.name,
          bioDataPdfSizeLabel: sizeLabel,
          bioDataPdfDataUrl:
            typeof reader.result === "string" ? reader.result : null,
          validationStatus: "pending",
          validatedBy: null,
          validatedAt: null,
        }));
      };
      reader.readAsDataURL(file);
    } else {
      setForm((prev) => ({
        ...prev,
        bioDataPdfName: file.name,
        bioDataPdfSizeLabel: sizeLabel,
        bioDataPdfDataUrl: null,
        validationStatus: "pending",
        validatedBy: null,
        validatedAt: null,
      }));
    }
    setSavedNotice(false);
  }

  function handleAddSkill() {
    const trimmed = newSkill.trim();
    if (!trimmed || form.skills.includes(trimmed)) return;
    setForm((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill("");
    setSavedNotice(false);
  }

  function handleRemoveSkill(skill: string) {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
    setSavedNotice(false);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateBioData(form);
    setSavedNotice(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <ProfessorPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1040px]">
          <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
                Professor Bio Data &amp; Skills
              </p>
              <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
                Faculty Bio Data &amp; Verification
              </h1>
              <p className="mt-1.5 max-w-2xl text-[15px] text-white/70">
                Upload your official Bio Data and technical skills. Once
                validated by the Company, you are matched and assigned to
                problem statements aligning with your expertise.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/mentor/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#ff6b2c]/60 hover:bg-white/[0.12]"
              >
                <ArrowLeft className="h-4 w-4" />
                Go back to Dashboard
              </Link>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold ${
                  form.validationStatus === "validated"
                    ? "border border-[#ff6b2c]/45 bg-[#ff6b2c]/15 text-white"
                    : "border border-white/15 bg-white/[0.04] text-white/75"
                }`}
              >
                {form.validationStatus === "validated" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#ff6b2c]" />
                    Validated by {form.validatedBy || "Company"}
                  </>
                ) : (
                  "Pending Company Validation"
                )}
              </span>
            </div>
          </section>

          {savedNotice && (
            <div
              role="status"
              className="mb-6 flex items-center gap-2 rounded-2xl border border-[#ff6b2c]/35 bg-[#ff6b2c]/12 px-4 py-3 text-[13px] font-medium text-white"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ff6b2c] text-white">
                <Check className="h-3 w-3 stroke-[2.75]" />
              </span>
              Professor Bio Data saved and visible to Companies for validation.
            </div>
          )}

          <form
            onSubmit={handleSave}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
          >
            {/* Left: Bio Data Form + PDF Upload */}
            <section className="lg:col-span-7 glass-surface rounded-2xl p-6 space-y-4">
              <h2 className="text-[22px] font-normal text-white">
                Bio Data Document &amp; Credentials
              </h2>

              {/* PDF Upload */}
              <div>
                <label className="block text-[12px] font-semibold text-white/75 mb-1.5">
                  Upload Bio Data / CV (PDF)
                </label>
                {!form.bioDataPdfName ? (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.03] px-4 py-5 text-center hover:border-[#ff6b2c] hover:bg-white/[0.06]">
                    <Upload className="h-5 w-5 text-[#ff6b2c] mb-1.5" />
                    <span className="text-[13px] font-semibold text-white">
                      Click to upload Professor Bio Data PDF
                    </span>
                    <span className="mt-0.5 text-[11px] text-white/50">
                      Visible to companies for verification
                    </span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handlePdfUpload}
                      className="sr-only"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="h-4 w-4 shrink-0 text-[#ff6b2c]" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-white">
                          {form.bioDataPdfName}
                        </p>
                        <p className="text-[11px] text-white/50">
                          {form.bioDataPdfSizeLabel || "PDF attached"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer rounded-full border border-[#ff6b2c]/50 bg-[#ff6b2c]/15 px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#ff6b2c]">
                        Replace
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          onChange={handlePdfUpload}
                          className="sr-only"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            bioDataPdfName: null,
                            bioDataPdfSizeLabel: null,
                            bioDataPdfDataUrl: null,
                          }))
                        }
                        aria-label="Remove Bio Data PDF"
                        className="rounded-full p-1 text-white/55 hover:text-white cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
                {pdfError && (
                  <p className="mt-1.5 text-[12px] text-red-300">{pdfError}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-white/75">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      setSavedNotice(false);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-white/75">
                    Institutional Email ID
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setSavedNotice(false);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-white/75">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      setForm({ ...form, title: e.target.value });
                      setSavedNotice(false);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-white/75">
                    Department
                  </label>
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) => {
                      setForm({ ...form, department: e.target.value });
                      setSavedNotice(false);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-white/75">
                    University / Institution
                  </label>
                  <input
                    type="text"
                    value={form.university}
                    onChange={(e) => {
                      setForm({ ...form, university: e.target.value });
                      setSavedNotice(false);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-white/75">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={form.experienceYears}
                    onChange={(e) => {
                      setForm({ ...form, experienceYears: e.target.value });
                      setSavedNotice(false);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold text-white/75">
                  Academic &amp; Research Bio Summary
                </label>
                <textarea
                  rows={4}
                  value={form.bio}
                  onChange={(e) => {
                    setForm({ ...form, bio: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] text-white focus:border-[#ff6b2c] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-[#ff6b2c] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.35)] hover:bg-[#e55619] cursor-pointer"
              >
                Save Bio Data for Company Validation
              </button>
            </section>

            {/* Right: Professor Skills used for PS Matching */}
            <section className="lg:col-span-5 glass-surface rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="text-[22px] font-normal text-white">
                  Expertise &amp; Skills
                </h2>
                <p className="mt-1 text-[13px] text-white/60">
                  These skills determine which Company Problem Statements you are
                  matched and assigned to.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-white"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="text-white/50 hover:text-[#ff6b2c] cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                  placeholder="Add skill (e.g., Robotics, NLP)"
                  className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[13px] text-white placeholder:text-white/40 focus:border-[#ff6b2c] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white hover:border-[#ff6b2c] hover:text-[#ff6b2c] cursor-pointer"
                >
                  Add
                </button>
              </div>
            </section>
          </form>
        </div>
      </main>
    </div>
  );
}
