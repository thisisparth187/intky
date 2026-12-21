"use client";

import { useCallback, useEffect, useState } from "react";

export interface StudentProfileData {
  fullName: string;
  email: string;
  university: string;
  degree: string;
  graduationYear: string;
  portfolioUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  avatarDataUrl: string | null;
  bio: string;
  skills: string[];
  aiAnalysisStatus: "idle" | "queued";
  lastSyncedAt: string | null;
}

export interface StudentApplicationRecord {
  problemId: string;
  appliedAt: string;
  note: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

const PROFILE_STORAGE_KEY = "projectbridge_student_profile_v1";
const APPLICATIONS_STORAGE_KEY = "projectbridge_student_applications_v1";

export const DEFAULT_STUDENT_PROFILE: StudentProfileData = {
  fullName: "Aarav Kulkarni",
  email: "aarav.kulkarni@university.edu",
  university: "National Institute of Technology",
  degree: "B.Tech in Computer Science & AI",
  graduationYear: "2027",
  portfolioUrl: "https://github.com/aarav-kulkarni",
  linkedinUrl: "",
  githubUrl: "",
  avatarDataUrl: null,
  bio: "Final-year engineering student focused on edge computer vision, real-time telemetry pipelines, and full-stack product delivery.",
  skills: ["Python", "PyTorch", "TypeScript", "Next.js", "Edge AI"],
  aiAnalysisStatus: "idle",
  lastSyncedAt: null,
};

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

function readArrayStorage<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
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

export function useStudentWorkspace() {
  const [profile, setProfile] = useState<StudentProfileData>(
    DEFAULT_STUDENT_PROFILE
  );
  const [applications, setApplications] = useState<StudentApplicationRecord[]>(
    []
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProfile(readStorage(PROFILE_STORAGE_KEY, DEFAULT_STUDENT_PROFILE));
    setApplications(readArrayStorage(APPLICATIONS_STORAGE_KEY, []));
    setHydrated(true);
  }, []);

  const updateProfile = useCallback((next: StudentProfileData) => {
    setProfile(next);
    writeStorage(PROFILE_STORAGE_KEY, next);
  }, []);

  const applyToProblem = useCallback((problemId: string, note: string) => {
    setApplications((prev) => {
      if (prev.some((a) => a.problemId === problemId)) return prev;
      const next: StudentApplicationRecord[] = [
        {
          problemId,
          appliedAt: new Date().toISOString().slice(0, 10),
          note: note.trim(),
        },
        ...prev,
      ];
      writeStorage(APPLICATIONS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const hasApplied = useCallback(
    (problemId: string) => applications.some((a) => a.problemId === problemId),
    [applications]
  );

  return {
    hydrated,
    profile,
    applications,
    updateProfile,
    applyToProblem,
    hasApplied,
  };
}

/**
 * Deterministic required-skill extractor for company problem statements.
 */
export function extractRequiredSkills(
  title: string,
  description: string
): SkillGroup[] {
  const text = `${title} ${description}`.toLowerCase();

  const languages = new Set<string>();
  const aiAndSystems = new Set<string>();
  const backendAndData = new Set<string>();
  const frontendAndUi = new Set<string>();

  if (/(python|pytorch|tensorflow|vision|ml|ai|anomaly|telemetry|model)/.test(text)) {
    languages.add("Python");
  }
  if (/(typescript|next|react|dashboard|portal|web|frontend)/.test(text)) {
    languages.add("TypeScript");
    frontendAndUi.add("React / Next.js");
  }
  if (/(c\+\+|jetson|orin|edge|embedded|iot|fps|hardware|sensor)/.test(text)) {
    languages.add("C++ / CUDA");
    aiAndSystems.add("Edge Inference (TensorRT / ONNX)");
  }
  if (/(vision|crack|defect|image|camera|detection|conveyor)/.test(text)) {
    aiAndSystems.add("Computer Vision (OpenCV / YOLO)");
    aiAndSystems.add("Model Quantization");
  }
  if (/(anomaly|predict|bms|degradation|forecast|ml|ai)/.test(text)) {
    aiAndSystems.add("Time-Series Anomaly Detection");
    aiAndSystems.add("PyTorch / Scikit-learn");
  }
  if (/(telemetry|stream|ingest|pipeline|real-time|api|backend|server|database|sql)/.test(text)) {
    backendAndData.add("FastAPI / REST Streaming");
    backendAndData.add("Time-Series / SQL Database");
  }
  if (/(dashboard|visual|chart|monitor|portal|ui)/.test(text)) {
    frontendAndUi.add("Tailwind CSS");
    frontendAndUi.add("Real-Time Data Visualization");
  }
  if (/(cloud|docker|kubernetes|deploy|aws|azure|gcp)/.test(text)) {
    backendAndData.add("Docker & Cloud Deployment");
  }
  if (/(security|auth|encrypt|cyber)/.test(text)) {
    backendAndData.add("API Security & Auth");
  }

  // Ensure every problem statement has a rich, realistic set of required skills
  if (languages.size === 0) languages.add("Python");
  if (languages.size === 1 && !languages.has("TypeScript")) languages.add("TypeScript");
  if (aiAndSystems.size === 0) aiAndSystems.add("Applied System Architecture");
  if (backendAndData.size === 0) {
    backendAndData.add("REST APIs & Data Persistence");
  }
  if (frontendAndUi.size === 0) {
    frontendAndUi.add("Modern Web Dashboard");
  }

  return [
    { category: "Programming Languages", items: Array.from(languages) },
    { category: "AI, ML & Core Systems", items: Array.from(aiAndSystems) },
    { category: "Backend & Data", items: Array.from(backendAndData) },
    { category: "Frontend & Visualization", items: Array.from(frontendAndUi) },
  ];
}
