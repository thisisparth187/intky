import { apiFetch } from "@/lib/api";

export interface StudentProfileSummary {
  name: string;
  email: string;
  skills: string[];
}

export async function getStudentProfile(): Promise<StudentProfileSummary> {
  return apiFetch<StudentProfileSummary>("/student/profile");
}
