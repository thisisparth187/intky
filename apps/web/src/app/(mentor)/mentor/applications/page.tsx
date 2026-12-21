"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { ProfessorPortalHeader } from "@/features/mentor/ProfessorPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";

interface TeamApplication {
  id: string;
  problemId: string;
  problemTitle: string;
  teamName: string;
  leadStudent: string;
  membersCount: number;
  pitch: string;
  skills: string[];
  submittedAt: string;
  status: "pending" | "approved" | "declined";
}

const INITIAL_APPLICATIONS: TeamApplication[] = [
  {
    id: "app-201",
    problemId: "ps-102",
    problemTitle: "Predictive Fleet Battery Health & Thermal Telemetry Dashboard",
    teamName: "Team VoltSense",
    leadStudent: "Aarav Kulkarni",
    membersCount: 4,
    pitch:
      "Senior ECE & CS students with prior CAN-bus telemetry and PyTorch time-series forecasting experience on industrial IoT gateways.",
    skills: ["Time-Series ML", "TypeScript", "MQTT / Telemetry", "Thermal Modeling"],
    submittedAt: "2026-12-20",
    status: "pending",
  },
  {
    id: "app-202",
    problemId: "ps-102",
    problemTitle: "Predictive Fleet Battery Health & Thermal Telemetry Dashboard",
    teamName: "Team GridPulse",
    leadStudent: "Meera Nair",
    membersCount: 3,
    pitch:
      "Focuses on anomaly alerting pipelines and low-latency Grafana/Next.js operator dashboards for warehouse robotics fleets.",
    skills: ["Python", "Anomaly Detection", "Next.js", "PostgreSQL"],
    submittedAt: "2026-12-21",
    status: "pending",
  },
  {
    id: "app-203",
    problemId: "ps-101",
    problemTitle: "Real-Time Conveyor Defect Detection Using Edge Vision",
    teamName: "Team Vertex",
    leadStudent: "Kabir Deshmukh",
    membersCount: 4,
    pitch:
      "Quantized YOLOv8 + TensorRT pipeline benchmarked on Jetson Orin Nano at 64 FPS with automated frame capture.",
    skills: ["TensorRT", "Computer Vision", "CUDA", "Edge Deployment"],
    submittedAt: "2026-12-18",
    status: "approved",
  },
];

export default function MentorApplicationsPage() {
  const { problems, setProblemStage } = useCompanyWorkspace();
  const [applications, setApplications] =
    useState<TeamApplication[]>(INITIAL_APPLICATIONS);
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all");

  function handleApprove(app: TeamApplication) {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === app.id ? { ...item, status: "approved" } : item
      )
    );

    const matchingProblem = problems.find((p) => p.id === app.problemId);
    if (matchingProblem && matchingProblem.completedStage < 3) {
      setProblemStage(matchingProblem.id, 3, {
        assignedProfessor:
          matchingProblem.assignedProfessor || "Dr. Ananya Sharma",
        assignedTeam: `${app.teamName} (${app.membersCount} Students)`,
      });
    }
  }

  function handleDecline(appId: string) {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === appId ? { ...item, status: "declined" } : item
      )
    );
  }

  const visibleApplications = applications.filter((app) =>
    filter === "all" ? true : app.status === filter
  );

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
              Student Team Applications
            </h1>
            <p className="mt-1.5 text-[15px] text-white/75">
              Review student cohort proposals and assign qualified teams to
              mentored problem statements.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] p-1">
            {(["all", "pending", "approved"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                  filter === tab
                    ? "bg-[#ff6b2c] text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleApplications.map((app) => (
            <article
              key={app.id}
              className="glass-surface rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-white/50">
                    <span className="font-semibold text-[#ff6b2c]">
                      {app.teamName}
                    </span>
                    <span>•</span>
                    <span>
                      Lead: {app.leadStudent} ({app.membersCount} students)
                    </span>
                    <span>•</span>
                    <span>Applied {app.submittedAt}</span>
                  </div>
                  <h2 className="text-[20px] font-normal text-white">
                    {app.problemTitle}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                    {app.pitch}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {app.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-[12px] font-medium text-white/75"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {app.status === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleApprove(app)}
                        className="rounded-full bg-[#ff6b2c] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                      >
                        Approve &amp; Assign Team
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecline(app.id)}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                      >
                        Pass
                      </button>
                    </>
                  )}

                  {app.status === "approved" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6b2c] text-white">
                        <Check className="h-3 w-3 stroke-[2.75]" />
                      </span>
                      Team Approved
                    </span>
                  )}

                  {app.status === "declined" && (
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-medium text-white/50">
                      Passed
                    </span>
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
