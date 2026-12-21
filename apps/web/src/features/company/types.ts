export type PSStageNumber = 1 | 2 | 3 | 4 | 5;

export interface PSStageMeta {
  step: PSStageNumber;
  label: string;
  shortLabel: string;
}

export const PS_STAGES: PSStageMeta[] = [
  {
    step: 1,
    label: "Problem statement uploaded",
    shortLabel: "PS Uploaded",
  },
  {
    step: 2,
    label: "Professor assigned to PS",
    shortLabel: "Professor Assigned",
  },
  {
    step: 3,
    label: "Team assigned to PS",
    shortLabel: "Team Assigned",
  },
  {
    step: 4,
    label: "Product building in progress",
    shortLabel: "In Progress",
  },
  {
    step: 5,
    label: "Product completed",
    shortLabel: "Completed",
  },
];

export interface CompanyProfile {
  companyName: string;
  contactEmail: string;
  address: string;
  industry: string;
  website: string;
  contactPerson: string;
  phone: string;
  about: string;
  logoDataUrl: string | null;
}

export type TeamSectionRole =
  | "Frontend"
  | "Backend"
  | "AI / ML"
  | "DevOps & QA";

export interface AssignedTeamMember {
  name: string;
  email: string;
  section: TeamSectionRole;
  skills: string[];
}

export interface ProblemStatementItem {
  id: string;
  title: string;
  description: string;
  companyName: string;
  pdfName: string | null;
  pdfSizeLabel: string | null;
  pdfDataUrl: string | null;
  createdAt: string;
  completedStage: PSStageNumber;
  assignedProfessor: string | null;
  assignedTeam: string | null;
  teamMembers?: AssignedTeamMember[];
}
