"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  AssignedTeamMember,
  PSStageNumber,
  TeamSectionRole,
} from "@/features/company/types";
import { extractRequiredSkills } from "@/features/student/store";

export type BioValidationStatus = "pending" | "validated" | "needs_revision";

export interface ProfessorBioData {
  fullName: string;
  email: string;
  title: string;
  department: string;
  university: string;
  experienceYears: string;
  bio: string;
  skills: string[];
  bioDataPdfName: string | null;
  bioDataPdfSizeLabel: string | null;
  bioDataPdfDataUrl: string | null;
  validationStatus: BioValidationStatus;
  validatedBy: string | null;
  validatedAt: string | null;
}

export interface StudentApplicant {
  id: string;
  name: string;
  email: string;
  skills: string[];
  note: string;
  appliedAt: string;
  suggestedSection: TeamSectionRole;
  isLiveStudent?: boolean;
}

const MENTOR_BIO_STORAGE_KEY = "projectbridge_mentor_biodata_v1";
const TEAM_ROSTERS_STORAGE_KEY = "projectbridge_mentor_teams_v1";

export const DEFAULT_PROFESSOR_BIODATA: ProfessorBioData = {
  fullName: "Dr. Ananya Sharma",
  email: "ananya.sharma@university.edu",
  title: "Associate Professor",
  department: "Computer Science & AI",
  university: "National Institute of Technology",
  experienceYears: "11 years",
  bio: "Research lead in edge computer vision, embedded neural acceleration, and real-time industrial telemetry analytics. Supervised 18+ industry-sponsored capstone teams.",
  skills: [
    "Python",
    "PyTorch",
    "Computer Vision",
    "Edge AI",
    "FastAPI",
    "Time-Series ML",
    "TypeScript",
  ],
  bioDataPdfName: "Dr_Ananya_Sharma_BioData.pdf",
  bioDataPdfSizeLabel: "285 KB",
  bioDataPdfDataUrl: null,
  validationStatus: "pending",
  validatedBy: null,
  validatedAt: null,
};

export const SEEDED_APPLICANTS: StudentApplicant[] = [
  {
    id: "stu-fe-1",
    name: "Diya Nair",
    email: "diya.nair@student.edu",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    note: "Built real-time monitoring dashboards in Next.js and WebSockets.",
    appliedAt: "2026-12-19",
    suggestedSection: "Frontend",
  },
  {
    id: "stu-be-1",
    name: "Kabir Verma",
    email: "kabir.verma@student.edu",
    skills: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    note: "Experienced in high-throughput REST APIs and time-series ingestion.",
    appliedAt: "2026-12-19",
    suggestedSection: "Backend",
  },
  {
    id: "stu-ai-1",
    name: "Meera Iyer",
    email: "meera.iyer@student.edu",
    skills: ["Python", "PyTorch", "OpenCV", "TensorRT", "ONNX"],
    note: "Published edge vision quantization benchmark on Jetson Orin.",
    appliedAt: "2026-12-20",
    suggestedSection: "AI / ML",
  },
];

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as object) } as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function inferSectionFromSkills(skills: string[]): TeamSectionRole {
  const joined = skills.join(" ").toLowerCase();
  if (/(react|next|tailwind|frontend|ui|css|html)/.test(joined)) {
    return "Frontend";
  }
  if (/(pytorch|tensorflow|opencv|yolo|onnx|tensorrt|ml|ai|vision)/.test(joined)) {
    return "AI / ML";
  }
  if (/(fastapi|django|node|express|sql|postgres|backend|api)/.test(joined)) {
    return "Backend";
  }
  return "DevOps & QA";
}

export function computeProfessorSkillMatch(
  professorSkills: string[],
  problemTitle: string,
  problemDescription: string
): { matchedSkills: string[]; matchPercent: number } {
  const required = extractRequiredSkills(problemTitle, problemDescription)
    .flatMap((g) => g.items)
    .map((s) => s.toLowerCase());

  const profLower = professorSkills.map((s) => s.toLowerCase());
  const matched = new Set<string>();

  for (const profSkill of professorSkills) {
    const p = profSkill.toLowerCase();
    const hits = required.some(
      (req) => req.includes(p) || p.includes(req.split(" ")[0])
    );
    if (hits) matched.add(profSkill);
  }

  // Also check reverse keywords in title/description directly
  const rawText = `${problemTitle} ${problemDescription}`.toLowerCase();
  for (const profSkill of professorSkills) {
    const token = profSkill.toLowerCase().split(" ")[0];
    if (token.length >= 2 && rawText.includes(token)) {
      matched.add(profSkill);
    }
  }

  const baseRatio =
    profLower.length > 0
      ? Math.min(1, matched.size / Math.max(2, Math.min(4, required.length)))
      : 0;
  const matchPercent = Math.max(
    matched.size > 0 ? 45 : 15,
    Math.round(baseRatio * 100)
  );

  return {
    matchedSkills: Array.from(matched),
    matchPercent: Math.min(98, matchPercent),
  };
}

export function useMentorWorkspace() {
  const [bioData, setBioData] = useState<ProfessorBioData>(
    DEFAULT_PROFESSOR_BIODATA
  );
  const [teamRosters, setTeamRosters] = useState<
    Record<string, AssignedTeamMember[]>
  >({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setBioData(readStorage(MENTOR_BIO_STORAGE_KEY, DEFAULT_PROFESSOR_BIODATA));
    try {
      const rawTeams = window.localStorage.getItem(TEAM_ROSTERS_STORAGE_KEY);
      if (rawTeams) {
        setTeamRosters(
          JSON.parse(rawTeams) as Record<string, AssignedTeamMember[]>
        );
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  const updateBioData = useCallback((next: ProfessorBioData) => {
    setBioData(next);
    writeStorage(MENTOR_BIO_STORAGE_KEY, next);
  }, []);

  const validateBioData = useCallback(
    (companyName: string, status: BioValidationStatus) => {
      setBioData((prev) => {
        const next: ProfessorBioData = {
          ...prev,
          validationStatus: status,
          validatedBy: status === "validated" ? companyName : null,
          validatedAt:
            status === "validated" ? new Date().toISOString().slice(0, 10) : null,
        };
        writeStorage(MENTOR_BIO_STORAGE_KEY, next);
        return next;
      });
    },
    []
  );

  const saveTeamRoster = useCallback(
    (problemId: string, members: AssignedTeamMember[]) => {
      setTeamRosters((prev) => {
        const next = { ...prev, [problemId]: members };
        writeStorage(TEAM_ROSTERS_STORAGE_KEY, next);
        return next;
      });
    },
    []
  );

  return {
    hydrated,
    bioData,
    teamRosters,
    updateBioData,
    validateBioData,
    saveTeamRoster,
  };
}

export type { PSStageNumber };
