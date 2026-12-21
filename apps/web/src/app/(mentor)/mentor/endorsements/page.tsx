"use client";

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
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <ProfessorPortalHeader />

      <main className="mx-auto w-full max-w-[1128px] flex-1 px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Professor &amp; Mentor Portal
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              Faculty Endorsements
            </h1>
            <p className="mt-1.5 text-[15px] text-white/75">
              Verify student engineering deliverables and issue formal faculty
              skill endorsements ({pendingCount} pending review).
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] p-1">
            {(["all", "pending", "endorsed"] as const).map((filterKey) => (
              <button
                key={filterKey}
                type="button"
                onClick={() => setTab(filterKey)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                  tab === filterKey
                    ? "bg-[#ff6b2c] text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {filterKey}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="glass-surface rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-white/50">
                    <span className="font-semibold text-[#ff6b2c]">
                      {item.studentOrTeam}
                    </span>
                    <span>•</span>
                    <span>Requested {item.requestedOn}</span>
                  </div>
                  <h2 className="text-[20px] font-normal text-white">
                    {item.competency}
                  </h2>
                  <p className="mt-1 text-[13px] font-medium text-white/50">
                    Project: {item.projectTitle}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-white/75">
                    {item.evidenceSummary}
                  </p>
                </div>

                <div className="shrink-0">
                  {item.endorsed ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-white">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6b2c] text-white">
                        <Check className="h-3 w-3 stroke-[2.75]" />
                      </span>
                      Endorsed by Faculty
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleEndorse(item.id)}
                      className="rounded-full bg-[#ff6b2c] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                    >
                      Approve Endorsement
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
