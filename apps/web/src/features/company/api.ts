import { apiFetch } from "@/lib/api";
import type { ProblemStatementItem } from "./types";

export async function listCompanyProblems(): Promise<ProblemStatementItem[]> {
  return apiFetch<ProblemStatementItem[]>("/company/problems");
}
