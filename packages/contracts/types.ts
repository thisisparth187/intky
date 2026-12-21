export type Role = "company" | "professor" | "student";

export type ProblemStage = 1 | 2 | 3 | 4 | 5;

export interface ProblemContract {
  id: string;
  title: string;
  description: string;
  companyName: string;
  completedStage: ProblemStage;
  pdfName?: string | null;
}
