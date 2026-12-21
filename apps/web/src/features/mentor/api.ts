import { apiFetch } from "@/lib/api";

export interface MentorProfileSummary {
  name: string;
  department: string;
  email: string;
}

export async function getMentorProfile(): Promise<MentorProfileSummary> {
  return apiFetch<MentorProfileSummary>("/mentor/profile");
}
