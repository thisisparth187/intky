import React, { useState } from "react";
import { Link } from "react-router-dom";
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
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <StudentPortalHeader />

      <main className="w-full flex-1 px-4 sm:px-6 lg:px-10 py-8">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Curated Matches
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Recommended Challenges
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#6e6e73]">
              Industry problem statements matched to your verified engineering
              skills and academic focus.
            </p>
          </div>

          <Link
            to="/student/dashboard"
            className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[13px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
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
                    ? "bg-[#19171c] text-white"
                    : "border border-[#d7d7db] bg-[#f2f1f3] text-[#6e6e73] hover:bg-[#e5e4e7] hover:text-[#19171c]"
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        {!hydrated ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center text-[14px] text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            Loading recommendations...
          </div>
        ) : enriched.length === 0 ? (
          <div className="rounded-2xl border border-[#d7d7db] bg-white p-8 text-center text-[15px] text-[#6e6e73] shadow-[0_2px_12px_rgba(25,23,28,0.04)]">
            No problem statements found in this track yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {enriched.map(({ ps, meta }) => {
              const stageMeta = PS_STAGES.find(
                (s) => s.step === ps.completedStage
              );
              return (
                <article
                  key={ps.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold text-[#7a40ed]">
                        {ps.companyName}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#f5ff63] px-2.5 py-0.5 text-[11px] font-semibold text-[#19171c]">
                        <Check className="h-3 w-3 text-[#7a40ed] stroke-[2.75]" />
                        {meta.match}
                      </span>
                    </div>

                    <h2 className="font-display text-[21px] font-bold leading-snug text-[#19171c]">
                      {ps.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#6e6e73]">
                      {ps.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {meta.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#19171c]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#f2f1f3] pt-4">
                    <span className="text-[12px] font-medium text-[#6e6e73]">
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
                        className="rounded-full bg-[#19171c] px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
                      >
                        Apply &amp; Assign Team
                      </button>
                    ) : ps.completedStage >= 3 ? (
                      <Link
                        to="/student/applications"
                        className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-1.5 text-[12px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7]"
                      >
                        View in Applications
                      </Link>
                    ) : (
                      <span className="text-[12px] font-medium text-[#97979b]">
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
