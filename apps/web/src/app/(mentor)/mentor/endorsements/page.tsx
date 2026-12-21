import React, { useState } from "react";
import { Check } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";

interface EndorsementRequest {
  id: string;
  studentOrTeam: string;
  projectTitle: string;
  competency: string;
  evidenceSummary: string;
  requestedOn: string;
  endorsed: boolean;
}

const INITIAL_ENDORSEMENTS: EndorsementRequest[] = [
  {
    id: "end-1",
    studentOrTeam: "Team Vertex — Kabir Deshmukh & Cohort",
    projectTitle: "Real-Time Conveyor Defect Detection Using Edge Vision",
    competency: "Edge Inference & Model Quantization (INT8 TensorRT)",
    evidenceSummary:
      "Submitted latency benchmarks demonstrating 62 FPS inference on Jetson Orin Nano with 94.8% mAP on micro-crack validation samples.",
    requestedOn: "2026-12-20",
    endorsed: false,
  },
  {
    id: "end-2",
    studentOrTeam: "Riya Sen (Team Vertex)",
    projectTitle: "Real-Time Conveyor Defect Detection Using Edge Vision",
    competency: "High-Speed Camera Calibration & Dataset Curation",
    evidenceSummary:
      "Authored automated optical calibration scripts and curated 4,200 labeled industrial conveyor frames.",
    requestedOn: "2026-12-19",
    endorsed: true,
  },
  {
    id: "end-3",
    studentOrTeam: "Aarav Kulkarni (Team VoltSense)",
    projectTitle: "Predictive Fleet Battery Health & Thermal Telemetry Dashboard",
    competency: "Embedded Telemetry & Anomaly Modeling",
    evidenceSummary:
      "Completed faculty pre-screening lab review on BMS time-series feature extraction and thermal drift thresholds.",
    requestedOn: "2026-12-21",
    endorsed: false,
  },
];

export default function MentorEndorsementsPage() {
  const [items, setItems] = useState<EndorsementRequest[]>(INITIAL_ENDORSEMENTS);
  const [tab, setTab] = useState<"all" | "pending" | "endorsed">("all");

  function toggleEndorse(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, endorsed: true } : item
      )
    );
  }

  const filtered = items.filter((item) => {
    if (tab === "pending") return !item.endorsed;
    if (tab === "endorsed") return item.endorsed;
    return true;
  });

  const pendingCount = items.filter((i) => !i.endorsed).length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <ProfessorPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Professor &amp; Mentor Portal
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Faculty Endorsements
            </h1>
            <p className="mt-1.5 text-[15px] text-[#6e6e73]">
              Verify student engineering deliverables and issue formal faculty
              skill endorsements ({pendingCount} pending review).
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#d7d7db] bg-[#f2f1f3] p-1">
            {(["all", "pending", "endorsed"] as const).map((filterKey) => (
              <button
                key={filterKey}
                type="button"
                onClick={() => setTab(filterKey)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                  tab === filterKey
                    ? "bg-[#19171c] text-white"
                    : "text-[#6e6e73] hover:text-[#19171c]"
                }`}
              >
                {filterKey}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
            >
              <div>
                <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73]">
                  <span className="font-semibold text-[#7a40ed]">
                    {item.studentOrTeam}
                  </span>
                  <span>•</span>
                  <span>Requested {item.requestedOn}</span>
                </div>
                <h2 className="font-display text-[20px] font-bold text-[#19171c]">
                  {item.competency}
                </h2>
                <p className="mt-1 text-[13px] font-medium text-[#97979b]">
                  Project: {item.projectTitle}
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#6e6e73]">
                  {item.evidenceSummary}
                </p>
              </div>

              <div className="border-t border-[#f2f1f3] pt-4">
                {item.endorsed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-4 py-2 text-[13px] font-semibold text-[#7a40ed]">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                      <Check className="h-3 w-3 stroke-[2.75]" />
                    </span>
                    Endorsed by Faculty
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleEndorse(item.id)}
                    className="rounded-full bg-[#19171c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2d2a32] cursor-pointer"
                  >
                    Approve Endorsement
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
