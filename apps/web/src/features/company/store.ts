"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  CompanyProfile,
  ProblemStatementItem,
  PSStageNumber,
} from "./types";

const PROFILE_STORAGE_KEY = "projectbridge_company_profile_v1";
const PROBLEMS_STORAGE_KEY = "projectbridge_company_problems_v1";

export const DEFAULT_COMPANY_PROFILE: CompanyProfile = {
  companyName: "Aether Robotics Pvt. Ltd.",
  contactEmail: "engineering@aetherrobotics.io",
  address: "Tower B, Tech Park, Bengaluru, India",
  industry: "Industrial Automation & AI",
  website: "https://aetherrobotics.io",
  contactPerson: "Rohan Mehta",
  phone: "+91 98450 11223",
  about:
    "Partnering with university faculty and student engineering teams to solve real-world computer vision, edge inference, and telemetry challenges.",
  logoDataUrl: null,
};

export const INITIAL_PROBLEMS: ProblemStatementItem[] = [
  {
    id: "ps-101",
    title: "Real-Time Conveyor Defect Detection Using Edge Vision",
    description:
      "Design a lightweight computer vision pipeline capable of detecting surface micro-cracks on high-speed manufacturing lines at 60 FPS using quantized models deployed on Jetson Orin Nano.",
    companyName: "Aether Robotics Pvt. Ltd.",
    pdfName: "Conveyor_Defect_Detection_Brief.pdf",
    pdfSizeLabel: "420 KB",
    pdfDataUrl: null,
    createdAt: "2026-12-18",
    completedStage: 3,
    assignedProfessor: "Dr. Ananya Sharma (Computer Vision Lab)",
    assignedTeam: "Team Vertex (4 Students)",
  },
  {
    id: "ps-102",
    title: "Predictive Fleet Battery Health & Thermal Telemetry Dashboard",
    description:
      "Build an anomaly detection and telemetry portal that ingests time-series BMS readings from autonomous warehouse AGVs and predicts cell degradation 14 days ahead.",
    companyName: "Aether Robotics Pvt. Ltd.",
    pdfName: "Fleet_Telemetry_Spec.pdf",
    pdfSizeLabel: "310 KB",
    pdfDataUrl: null,
    createdAt: "2026-12-20",
    completedStage: 1,
    assignedProfessor: null,
    assignedTeam: null,
  },
];

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function useCompanyWorkspace() {
  const [profile, setProfile] = useState<CompanyProfile>(DEFAULT_COMPANY_PROFILE);
  const [problems, setProblems] = useState<ProblemStatementItem[]>(INITIAL_PROBLEMS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProfile(readStorage(PROFILE_STORAGE_KEY, DEFAULT_COMPANY_PROFILE));
    setProblems(readStorage(PROBLEMS_STORAGE_KEY, INITIAL_PROBLEMS));
    setHydrated(true);
  }, []);

  const updateProfile = useCallback((next: CompanyProfile) => {
    setProfile(next);
    writeStorage(PROFILE_STORAGE_KEY, next);
  }, []);

  const addProblem = useCallback(
    (input: {
      title: string;
      description: string;
      pdfName: string | null;
      pdfSizeLabel: string | null;
      pdfDataUrl: string | null;
    }) => {
      const newItem: ProblemStatementItem = {
        id: `ps-${Date.now()}`,
        title: input.title.trim(),
        description: input.description.trim(),
        companyName: profile.companyName || "Company Partner",
        pdfName: input.pdfName,
        pdfSizeLabel: input.pdfSizeLabel,
        pdfDataUrl: input.pdfDataUrl,
        createdAt: new Date().toISOString().slice(0, 10),
        completedStage: 1,
        assignedProfessor: null,
        assignedTeam: null,
      };
      setProblems((prev) => {
        const updated = [newItem, ...prev];
        writeStorage(PROBLEMS_STORAGE_KEY, updated);
        return updated;
      });
      return newItem;
    },
    [profile.companyName]
  );

  const setProblemStage = useCallback(
    (
      id: string,
      stage: PSStageNumber,
      meta?: {
        assignedProfessor?: string | null;
        assignedTeam?: string | null;
        teamMembers?: ProblemStatementItem["teamMembers"];
      }
    ) => {
      setProblems((prev) => {
        const updated = prev.map((item) => {
          if (item.id !== id) return item;
          return {
            ...item,
            completedStage: stage,
            assignedProfessor:
              meta?.assignedProfessor !== undefined
                ? meta.assignedProfessor
                : stage >= 2
                ? item.assignedProfessor || "Dr. Ananya Sharma"
                : null,
            assignedTeam:
              meta?.assignedTeam !== undefined
                ? meta.assignedTeam
                : stage >= 3
                ? item.assignedTeam || "Student Engineering Cohort"
                : null,
            teamMembers:
              meta?.teamMembers !== undefined
                ? meta.teamMembers
                : item.teamMembers,
          };
        });
        writeStorage(PROBLEMS_STORAGE_KEY, updated);
        return updated;
      });
    },
    []
  );

  const removeProblem = useCallback((id: string) => {
    setProblems((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      writeStorage(PROBLEMS_STORAGE_KEY, updated);
      return updated;
    });
  }, []);

  return {
    hydrated,
    profile,
    problems,
    updateProfile,
    addProblem,
    setProblemStage,
    removeProblem,
  };
}
