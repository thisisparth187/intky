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
    <div className="min-h-screen flex flex-col bg-white text-[#19171c]">
      <ProfessorPortalHeader />

      <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#7a40ed]">
              Professor &amp; Mentor Portal
            </p>
            <h1 className="mt-1 font-display text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#19171c]">
              Student Team Applications
            </h1>
            <p className="mt-1.5 text-[15px] text-[#6e6e73]">
              Review student cohort proposals and assign qualified teams to
              mentored problem statements.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#d7d7db] bg-[#f2f1f3] p-1">
            {(["all", "pending", "approved"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                  filter === tab
                    ? "bg-[#19171c] text-white"
                    : "text-[#6e6e73] hover:text-[#19171c]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {visibleApplications.map((app) => (
            <article
              key={app.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#d7d7db] bg-white p-6 shadow-[0_2px_12px_rgba(25,23,28,0.04)]"
            >
              <div>
                <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73]">
                  <span className="font-semibold text-[#7a40ed]">
                    {app.teamName}
                  </span>
                  <span>•</span>
                  <span>
                    Lead: {app.leadStudent} ({app.membersCount} students)
                  </span>
                  <span>•</span>
                  <span>Applied {app.submittedAt}</span>
                </div>
                <h2 className="font-display text-[20px] font-bold text-[#19171c]">
                  {app.problemTitle}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73]">
                  {app.pitch}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {app.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#29a9ff]/35 bg-[#e6f4ff] px-3 py-0.5 text-[12px] font-semibold text-[#19171c]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#f2f1f3] pt-4">
                {app.status === "pending" && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleApprove(app)}
                      className="rounded-full bg-[#7a40ed] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#9262f0] cursor-pointer"
                    >
                      Approve &amp; Assign Team
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecline(app.id)}
                      className="rounded-full border border-[#d7d7db] bg-[#f2f1f3] px-4 py-2 text-[13px] font-semibold text-[#19171c] transition-colors hover:bg-[#e5e4e7] cursor-pointer"
                    >
                      Pass
                    </button>
                  </>
                )}

                {app.status === "approved" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7a40ed]/30 bg-[#7a40ed]/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#7a40ed]">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#7a40ed] text-white">
                      <Check className="h-3 w-3 stroke-[2.75]" />
                    </span>
                    Team Approved
                  </span>
                )}

                {app.status === "declined" && (
                  <span className="rounded-full border border-[#d7d7db] bg-[#f5f5f5] px-3.5 py-1.5 text-[12px] font-medium text-[#97979b]">
                    Passed
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
