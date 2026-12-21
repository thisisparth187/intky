"use client";

import React, { useEffect, useState } from "react";
import { Check, ChevronDown, ChevronUp, Sparkles, Upload } from "lucide-react";
import type { StudentProfileData } from "./store";

interface StudentBottomProfileWidgetProps {
  profile: StudentProfileData;
  onSave: (next: StudentProfileData) => void;
}

export function StudentBottomProfileWidget({
  profile,
  onSave,
}: StudentBottomProfileWidgetProps) {
  const [expanded, setExpanded] = useState(true);
  const [fullName, setFullName] = useState(profile.fullName);
  const [avatarDataUrl, setAvatarDataUrl] = useState<string | null>(
    profile.avatarDataUrl
  );
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedinUrl);
  const [githubUrl, setGithubUrl] = useState(profile.githubUrl);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setFullName(profile.fullName);
    setAvatarDataUrl(profile.avatarDataUrl);
    setLinkedinUrl(profile.linkedinUrl);
    setGithubUrl(profile.githubUrl);
  }, [profile]);

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (PNG, JPG, WebP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Profile image must be under 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSavedMsg(null);

    const trimmedLinkedIn = linkedinUrl.trim();
    const trimmedGitHub = githubUrl.trim();

    if (!trimmedLinkedIn || !trimmedLinkedIn.toLowerCase().includes("linkedin.com")) {
      setError("Please enter a valid official LinkedIn profile URL.");
      return;
    }

    if (!trimmedGitHub || !trimmedGitHub.toLowerCase().includes("github.com")) {
      setError("Please enter a valid official GitHub profile URL.");
      return;
    }

    const updated: StudentProfileData = {
      ...profile,
      fullName: fullName.trim() || profile.fullName,
      avatarDataUrl,
      linkedinUrl: trimmedLinkedIn,
      githubUrl: trimmedGitHub,
      portfolioUrl: trimmedGitHub,
      aiAnalysisStatus: "queued",
      lastSyncedAt: new Date().toISOString().slice(0, 10),
    };

    onSave(updated);
    setSavedMsg("Saved! LinkedIn & GitHub profiles queued for AI analysis.");
  }

  const initials = (fullName || "ST")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <aside
      aria-label="Student profile and AI sync"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 w-[calc(100vw-2rem)] max-w-[360px]"
    >
      <div className="rounded-2xl border border-white/15 bg-[#121212]/90 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden">
        {/* Widget Header Bar */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.04] cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {avatarDataUrl ? (
              <img
                src={avatarDataUrl}
                alt={fullName}
                className="h-8 w-8 rounded-full object-cover border border-white/20"
              />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ff6b2c] text-[11px] font-bold text-white">
                {initials || "ST"}
              </span>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-[13px] font-semibold text-white">
                  Student Profile &amp; AI Sync
                </p>
                {profile.aiAnalysisStatus === "queued" && (
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#ff6b2c] shadow-[0_0_8px_#ff6b2c]" />
                )}
              </div>
              <p className="truncate text-[11px] text-white/55">
                {profile.aiAnalysisStatus === "queued"
                  ? "LinkedIn & GitHub ready for AI"
                  : "Upload photo, LinkedIn & GitHub"}
              </p>
            </div>
          </div>

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75">
            {expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </span>
        </button>

        {/* Collapsible Body */}
        {expanded && (
          <form
            onSubmit={handleSubmit}
            className="border-t border-white/10 px-4 pt-3.5 pb-4 space-y-3"
          >
            {/* Image Upload Row */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                {avatarDataUrl ? (
                  <img
                    src={avatarDataUrl}
                    alt="Student preview"
                    className="h-10 w-10 rounded-full object-cover border border-white/20"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[12px] font-bold text-white">
                    {initials || "ST"}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-white">
                    Profile Photo
                  </p>
                  <p className="text-[10px] text-white/50">
                    PNG / JPG up to 2 MB
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#ff6b2c]/50 bg-[#ff6b2c]/15 px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#ff6b2c]">
                  <Upload className="h-3 w-3" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
                {avatarDataUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarDataUrl(null)}
                    className="text-[11px] text-white/50 hover:text-white cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="widget-student-name"
                className="block text-[11px] font-medium text-white/75 mb-1"
              >
                Full Name
              </label>
              <input
                id="widget-student-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[13px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
              />
            </div>

            <div>
              <label
                htmlFor="widget-linkedin"
                className="block text-[11px] font-medium text-white/75 mb-1"
              >
                Official LinkedIn Profile URL
              </label>
              <input
                id="widget-linkedin"
                type="url"
                required
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://www.linkedin.com/in/username"
                className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[13px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
              />
            </div>

            <div>
              <label
                htmlFor="widget-github"
                className="block text-[11px] font-medium text-white/75 mb-1"
              >
                Official GitHub Profile URL
              </label>
              <input
                id="widget-github"
                type="url"
                required
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username"
                className="w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[13px] text-white placeholder:text-white/35 focus:border-[#ff6b2c] focus:outline-none focus:ring-1 focus:ring-[#ff6b2c]"
              />
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] text-white/60">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff6b2c]" />
              <span>
                Your LinkedIn &amp; GitHub data will be analyzed by AI for
                automated skill verification.
              </span>
            </div>

            {error && (
              <p className="text-[11px] font-medium text-red-300">{error}</p>
            )}

            {savedMsg && (
              <div className="flex items-center gap-1.5 rounded-lg border border-[#ff6b2c]/35 bg-[#ff6b2c]/12 px-2.5 py-1.5 text-[11px] font-medium text-white">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#ff6b2c]" />
                <span>{savedMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#ff6b2c] py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(255,107,44,0.35)] transition-colors hover:bg-[#e55619] cursor-pointer"
            >
              Save &amp; Prepare for AI Analysis
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}
