"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { StudentPortalHeader } from "@/features/student/StudentPortalHeader";
import { useCompanyWorkspace } from "@/features/company/store";
import { PS_STAGES } from "@/features/company/types";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
}

const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: "m-1",
    name: "Aarav Kulkarni",
    role: "Team Lead & ML Engineer",
    focus: "Edge quantization & ONNX runtime",
  },
  {
    id: "m-2",
    name: "Meera Nair",
    role: "Computer Vision Engineer",
    focus: "Dataset curation & defect detection",
  },
  {
    id: "m-3",
    name: "Rishabh Verma",
    role: "Full-Stack Developer",
    focus: "Telemetry APIs & React dashboards",
  },
  {
    id: "m-4",
    name: "Diya Sen",
    role: "Systems & QA Engineer",
    focus: "Hardware benchmarking & CI",
  },
];

export default function StudentTeamPage() {
  const { problems, setProblemStage } = useCompanyWorkspace();
  const [teamName, setTeamName] = useState("Team Vertex");
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");

  const teamProjects = problems.filter((p) => p.completedStage >= 3);

  function handleAddMember(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = newName.trim();
    const trimmedRole = newRole.trim();
    if (!trimmedName || !trimmedRole) return;

    setMembers((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: trimmedName,
        role: trimmedRole,
        focus: "Project delivery contributor",
      },
    ]);
    setNewName("");
    setNewRole("");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(255,107,44,0.10),transparent)] text-white">
      <StudentPortalHeader />

      <main className="mx-auto w-full max-w-[1128px] flex-1 px-4 py-8 sm:px-6">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#ff6b2c]">
              Cohort Collaboration
            </p>
            <h1 className="mt-1 text-[30px] sm:text-[36px] font-normal leading-[1.15] text-white">
              {teamName}
            </h1>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-white/75">
              Coordinate member roles, manage team capacity, and deliver
              assigned company challenges.
            </p>
          </div>

          <div className="glass-surface rounded-2xl px-4 py-2.5 text-center">
            <p className="text-[20px] font-semibold text-white">
              {members.length}
            </p>
            <p className="text-[11px] font-medium text-white/50">
              Team Members
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Squad Roster + Add Member */}
          <section className="lg:col-span-5 glass-surface rounded-2xl p-6">
            <div className="mb-4">
              <label
                htmlFor="team-name-input"
                className="block text-[12px] font-semibold uppercase tracking-wider text-white/50 mb-1.5"
              >
                Team Name
              </label>
              <input
                id="team-name-input"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[14px] font-medium text-white placeholder:text-white/40 focus:border-[#ff6b2c] focus:bg-white/[0.06] focus:outline-none"
              />
            </div>

            <h2 className="mt-5 mb-3 text-[20px] font-normal text-white">
              Members
            </h2>

            <ul className="space-y-2.5">
              {members.map((member) => (
                <li
                  key={member.id}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                >
                  <p className="text-[14px] font-semibold text-white">
                    {member.name}
                  </p>
                  <p className="text-[12px] font-medium text-[#ff6b2c]">
                    {member.role}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/50">
                    {member.focus}
                  </p>
                </li>
              ))}
            </ul>

            <form
              onSubmit={handleAddMember}
              className="mt-5 space-y-2.5 border-t border-white/10 pt-4"
            >
              <p className="text-[12px] font-semibold uppercase tracking-wider text-white/50">
                Add Teammate
              </p>
              <input
                type="text"
                placeholder="Student name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[13px] text-white placeholder:text-white/40 focus:border-[#ff6b2c] focus:bg-white/[0.06] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Role (e.g., Backend Engineer)"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[13px] text-white placeholder:text-white/40 focus:border-[#ff6b2c] focus:bg-white/[0.06] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#ff6b2c] py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
              >
                Add to {teamName || "Team"}
              </button>
            </form>
          </section>

          {/* Right: Assigned Team Projects */}
          <section className="lg:col-span-7 space-y-4">
            <h2 className="text-[22px] font-normal text-white">
              Assigned Problem Statements ({teamProjects.length})
            </h2>

            {teamProjects.length === 0 ? (
              <div className="glass-surface rounded-2xl p-6 text-[14px] text-white/75">
                Your team has no active assignments yet. Apply to a
                professor-endorsed challenge on the dashboard.
              </div>
            ) : (
              teamProjects.map((ps) => {
                const currentStage = PS_STAGES.find(
                  (s) => s.step === ps.completedStage
                );
                return (
                  <article
                    key={ps.id}
                    className="glass-surface rounded-2xl p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] font-semibold text-[#ff6b2c]">
                          {ps.companyName}
                        </p>
                        <h3 className="mt-1 text-[20px] font-normal text-white">
                          {ps.title}
                        </h3>
                      </div>

                      {ps.completedStage === 3 && (
                        <button
                          type="button"
                          onClick={() => setProblemStage(ps.id, 4)}
                          className="rounded-full bg-[#ff6b2c] px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                        >
                          Start Building
                        </button>
                      )}
                      {ps.completedStage === 4 && (
                        <button
                          type="button"
                          onClick={() => setProblemStage(ps.id, 5)}
                          className="rounded-full bg-[#ff6b2c] px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#e55619] cursor-pointer"
                        >
                          Mark Completed
                        </button>
                      )}
                      {ps.completedStage === 5 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ff6b2c] px-3 py-1 text-[12px] font-semibold text-white">
                          <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                          Completed
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                      {ps.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[12px] text-white/50">
                      <span>
                        Mentor: {ps.assignedProfessor ?? "Assigned Faculty"}
                      </span>
                      <span className="font-semibold text-white/75">
                        Stage {ps.completedStage} of 5 —{" "}
                        {currentStage?.label}
                      </span>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
