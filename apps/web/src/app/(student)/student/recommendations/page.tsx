"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { StudentPortalHeader } from "@/features/student/StudentPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES } from "@/features/company/types";

const STUDENT_TRACKS = [
  "All Tracks",
  "Computer Vision",
  "Edge AI",
  "Telemetry & IoT",
  "Systems Engineering",
];

function inferMatchMeta(title: string, description: string) {
  const text = `${title} ${description}`.toLowerCase();
  if (text.includes("vision") || text.includes("defect") || text.includes("jetson")) {
    return {
      track: "Computer Vision",
      match: "96% Fit",
      skills: ["PyTorch", "TensorRT", "Edge Inference"],
    };
  }
  if (text.includes("battery") || text.includes("telemetry") || text.includes("thermal")) {
    return {
      track: "Telemetry & IoT",
      match: "92% Fit",
      skills: ["Time-Series ML", "TypeScript", "Anomaly Detection"],
    };
  }
  return {
    track: "Systems Engineering",
    match: "88% Fit",
    skills: ["Full-Stack", "APIs", "Applied ML"],
  };
}

export default function StudentRecommendationsPage() {
  const { hydrated, problems, setProblemStage } = useCompanyWorkspace();
  const [selectedTrack, setSelectedTrack] = useState("All Tracks");

  const enriched = problems
    .map((ps) => ({
      ps,
      meta: inferMatchMeta(ps.title, ps.description),
    }))
    .filter(
      (item) =>
        selectedTrack === "All Tracks" || item.meta.track === selectedTrack
    );

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <StudentPortalHeader />

      <main className="mx-auto w-full max-w-[1128px] flex-1 px-4 py-8 sm:px-6">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Curated Matches
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Recommended Challenges
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-white/75">
              Industry problem statements matched to your verified engineering
              skills and academic focus.
            </p>
          </div>

          <Link
            href="/student/dashboard"
            className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Back to Dashboard
          </Link>
        </section>

        {/* Track Filter Pills */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {STUDENT_TRACKS.map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#ff6b2c] text-white"
                    : "border border-white/15 bg-white/[0.04] text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        {!hydrated ? (
          <div className="glass-surface rounded-2xl p-8 text-center text-[14px] text-white/75">
            Loading recommendations...
          </div>
        ) : enriched.length === 0 ? (
          <div className="glass-surface rounded-2xl p-8 text-center text-[15px] text-white/75">
            No problem statements found in this track yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {enriched.map(({ ps, meta }) => {
              const stageMeta = PS_STAGES.find(
                (s) => s.step === ps.completedStage
              );
              return (
                <article
                  key={ps.id}
                  className="glass-surface flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold text-[#ff6b2c]">
                        {ps.companyName}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#ff6b2c]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff6b2c]">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                        {meta.match}
                      </span>
                    </div>

                    <h2 className="text-[21px] font-normal leading-snug text-white">
                      {ps.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-white/75">
                      {ps.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {meta.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/75"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-[12px] font-medium text-white/50">
                      Stage {ps.completedStage}: {stageMeta?.shortLabel}
                    </span>

                    {ps.completedStage === 2 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setProblemStage(ps.id, 3, {
                            assignedTeam: "Team Vertex (4 Students)",
                          })
                        }
                        className="rounded-full bg-[#ff6b2c] px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                      >
                        Apply &amp; Assign Team
                      </button>
                    ) : ps.completedStage >= 3 ? (
                      <Link
                        href="/student/applications"
                        className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        View in Applications
                      </Link>
                    ) : (
                      <span className="text-[12px] font-medium text-white/50">
                        Pending Mentor Review
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
