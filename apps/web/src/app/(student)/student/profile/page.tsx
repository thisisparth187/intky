import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Upload } from "lucide-react";
import { StudentPortalHeader } from "@/features/student/StudentPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import {
  DEFAULT_STUDENT_PROFILE,
  useStudentWorkspace,
  type StudentProfileData,
} from "@/features/student/store";

export default function StudentProfilePage() {
  const { problems } = useCompanyWorkspace();
  const { profile: storedProfile, updateProfile } = useStudentWorkspace();
  const [profile, setProfile] = useState<StudentProfileData>(
    DEFAULT_STUDENT_PROFILE
  );
  const [newSkill, setNewSkill] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setProfile(storedProfile);
  }, [storedProfile]);

  const activeProjectsCount = problems.filter(
    (p) => p.completedStage >= 3 && p.completedStage < 5
  ).length;
  const completedProjectsCount = problems.filter(
    (p) => p.completedStage === 5
  ).length;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      ...profile,
      aiAnalysisStatus:
        profile.linkedinUrl.trim() && profile.githubUrl.trim()
          ? "queued"
          : profile.aiAnalysisStatus,
    });
    setSavedNotice(true);
  }

  function handleAddSkill() {
    const trimmed = newSkill.trim();
    if (!trimmed || profile.skills.includes(trimmed)) return;
    setProfile((prev) => ({
      ...prev,
      skills: [...prev.skills, trimmed],
    }));
    setNewSkill("");
    setSavedNotice(false);
  }

  function handleRemoveSkill(skill: string) {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
    setSavedNotice(false);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <StudentPortalHeader />

      <main className="w-full flex-1 px-4 sm:px-6 lg:px-10 py-8">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Student Record
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Academic &amp; Skill Profile
            </h1>
            <p className="mt-1.5 text-[15px] text-[#6e6e73]">
              Keep your academic details, technical skills, and portfolio links
              ready for faculty and industry partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/student/dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[13px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
            >
              <ArrowLeft className="h-4 w-4" />
              Go back to Dashboard
            </Link>
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-2.5 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[20px] font-bold text-[#7a40ed]">
                {activeProjectsCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Active Builds
              </p>
            </div>
            <div className="rounded-2xl border border-[#d7d7db] bg-white px-4 py-2.5 text-center shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
              <p className="text-[20px] font-bold text-[#19171c]">
                {completedProjectsCount}
              </p>
              <p className="text-[11px] font-medium text-[#6e6e73]">
                Delivered
              </p>
            </div>
          </div>
        </section>

        {savedNotice && (
          <div
            role="status"
            className="mb-6 flex items-center gap-2 rounded-2xl border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-4 py-2.5 text-[13px] font-medium text-[#19171c]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#7a40ed] text-white">
              <Check className="h-3 w-3 stroke-[2.75]" />
            </span>
            Student profile changes saved.
          </div>
        )}

        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
        >
          {/* Left: Academic Details */}
          <section className="lg:col-span-7 rounded-2xl border border-[#d7d7db] bg-white p-6 space-y-4 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <h2 className="font-display text-[22px] font-bold text-[#19171c]">
              Personal &amp; Academic Details
            </h2>

            {/* Profile Photo Upload */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#d7d7db] bg-[#f5f5f5] p-4">
              <div className="flex items-center gap-3">
                {profile.avatarDataUrl ? (
                  <img
                    src={profile.avatarDataUrl}
                    alt={profile.fullName}
                    className="h-14 w-14 rounded-full object-cover border border-[#d7d7db]"
                  />
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#7a40ed] text-[16px] font-bold text-white">
                    {(profile.fullName || "ST")
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((w) => w[0]?.toUpperCase() ?? "")
                      .join("") || "ST"}
                  </span>
                )}
                <div>
                  <p className="text-[14px] font-semibold text-[#19171c]">
                    Profile Photo
                  </p>
                  <p className="text-[12px] text-[#6e6e73]">
                    PNG, JPG, or WebP up to 2 MB (shown in header &amp; AI profile)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7a40ed]/35 bg-[#7a40ed]/10 px-4 py-1.5 text-[12px] font-semibold text-[#7a40ed] transition-colors hover:bg-[#7a40ed] hover:text-white">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file || !file.type.startsWith("image/")) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === "string") {
                          setProfile((prev) => ({
                            ...prev,
                            avatarDataUrl: reader.result as string,
                          }));
                          setSavedNotice(false);
                        }
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="sr-only"
                  />
                </label>
                {profile.avatarDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setProfile((prev) => ({ ...prev, avatarDataUrl: null }));
                      setSavedNotice(false);
                    }}
                    className="text-[12px] font-medium text-[#6e6e73] hover:text-[#19171c] cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div>
                <label
                  htmlFor="student-name"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  Full Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => {
                    setProfile({ ...profile, fullName: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-email"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  University Email
                </label>
                <input
                  id="student-email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => {
                    setProfile({ ...profile, email: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-university"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  University
                </label>
                <input
                  id="student-university"
                  type="text"
                  value={profile.university}
                  onChange={(e) => {
                    setProfile({ ...profile, university: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-degree"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  Degree Program
                </label>
                <input
                  id="student-degree"
                  type="text"
                  value={profile.degree}
                  onChange={(e) => {
                    setProfile({ ...profile, degree: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-grad"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  Graduation Year
                </label>
                <input
                  id="student-grad"
                  type="text"
                  value={profile.graduationYear}
                  onChange={(e) => {
                    setProfile({ ...profile, graduationYear: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-linkedin"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  Official LinkedIn Profile
                </label>
                <input
                  id="student-linkedin"
                  type="url"
                  placeholder="https://www.linkedin.com/in/username"
                  value={profile.linkedinUrl}
                  onChange={(e) => {
                    setProfile({ ...profile, linkedinUrl: e.target.value });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-github"
                  className="mb-1 block text-[12px] font-semibold text-[#19171c]"
                >
                  Official GitHub Profile
                </label>
                <input
                  id="student-github"
                  type="url"
                  placeholder="https://github.com/username"
                  value={profile.githubUrl || profile.portfolioUrl}
                  onChange={(e) => {
                    setProfile({
                      ...profile,
                      githubUrl: e.target.value,
                      portfolioUrl: e.target.value,
                    });
                    setSavedNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="student-bio"
                className="mb-1 block text-[12px] font-semibold text-[#19171c]"
              >
                Summary
              </label>
              <textarea
                id="student-bio"
                rows={4}
                value={profile.bio}
                onChange={(e) => {
                  setProfile({ ...profile, bio: e.target.value });
                  setSavedNotice(false);
                }}
                className="w-full rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[14px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="rounded-full bg-[#19171c] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
              >
                Save Profile
              </button>
            </div>
          </section>

          {/* Right: Verified Skills */}
          <section className="lg:col-span-5 rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            <h2 className="font-display text-[22px] font-bold text-[#19171c]">
              Technical Skills
            </h2>
            <p className="mt-1 text-[13px] text-[#6e6e73]">
              Skills used to match your profile to company problem statements.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-3 py-1 text-[12px] font-semibold text-[#19171c]"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="text-[#6e6e73] hover:text-[#7a40ed] cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="mt-5 flex gap-2 border-t border-[#f2f1f3] pt-4">
              <input
                type="text"
                placeholder="Add skill (e.g., Rust)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                className="flex-1 rounded-xl border border-[#d7d7db] bg-[#f2f1f3] px-3 py-2 text-[13px] text-[#19171c] placeholder:text-[#97979b] focus:border-[#7a40ed] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="rounded-full bg-[#7a40ed] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
              >
                Add
              </button>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
}
