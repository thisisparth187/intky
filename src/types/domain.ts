export type DemoRole = 'student' | 'company' | 'faculty';

export type SkillClassification =
  | 'Direct Match'
  | 'Proficiency Gap'
  | 'Partially Available'
  | 'Missing';

export type DifficultyTier = 'Low' | 'Medium' | 'High';

export type ApplicationStatus = 'Submitted' | 'Shortlisted' | 'Selected' | 'Rejected';

export type MilestoneStatus = 'Not Started' | 'In Progress' | 'Completed';

export type MentorshipStatus = 'Pending' | 'Accepted' | 'Declined';

export type ProjectDomain =
  | 'AI & Computer Vision'
  | 'Energy & IoT'
  | 'Industrial Automation'
  | 'Data & Retail Analytics'
  | 'Supply Chain & Optimization'
  | 'EdTech & Accessibility';

export interface SkillDefinition {
  id: string;
  name: string;
  category: 'Programming' | 'AI / ML' | 'Data' | 'Systems & Web' | 'Hardware & IoT';
}

export interface StudentSkill {
  skillName: string;
  proficiency: number; // 0-100
  evidenceNote?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  institution: string;
  degree: string;
  year: string;
  bio: string;
  portfolioUrl: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeFileName?: string;
  avatarInitials: string;
  skills: StudentSkill[];
  interests: ProjectDomain[];
}

export interface Company {
  id: string;
  name: string;
  contactName?: string;
  contactEmail?: string;
  phone?: string;
  industry: string;
  location: string;
  website: string;
  linkedinUrl?: string;
  githubUrl?: string;
  briefFileName?: string;
  description: string;
  logoInitials: string;
  accentBg: string;
}

export interface ProjectSkillRequirement {
  skillName: string;
  requiredProficiency: number; // 0-100
  weight: number; // percentage weights summing to 100
  criticality: 'Must-have' | 'Nice-to-have';
}

export interface Project {
  id: string;
  title: string;
  companyId: string;
  domain: ProjectDomain;
  summary: string;
  problemStatement: string;
  durationWeeks: number;
  durationLabel: string;
  teamSizeMin: number;
  teamSizeMax: number;
  projectType: 'Capstone Project' | 'Industry Internship' | 'Applied Research';
  preferredLevel: '3rd Year+' | 'Final Year' | 'Open to All Engineering Years';
  expectedOutcomes: string[];
  requiredSkills: ProjectSkillRequirement[];
  baseTechnicalComplexity: number; // 0-100 project intrinsic technical complexity
  status: 'Open' | 'Active' | 'Completed';
  createdAt: string;
  featuredOnLanding?: boolean;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  department: string;
  institution: string;
  experienceYears: number;
  availability: 'Available (2 teams)' | 'Limited (1 slot)' | 'At Capacity';
  bio: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeFileName?: string;
  researchInterests: string[];
  expertise: { skillName: string; proficiency: number }[];
}

export interface IndustryMentor {
  id: string;
  name: string;
  title: string;
  companyId: string;
  experienceYears: number;
  availability: string;
  expertise: { skillName: string; proficiency: number }[];
}

export interface Application {
  id: string;
  projectId: string;
  studentId: string;
  appliedAt: string;
  status: ApplicationStatus;
  note: string;
}

export interface TeamMemberAssignment {
  studentId: string;
  suggestedRole: string;
  contributionSummary: string;
}

export interface Team {
  id: string;
  name: string;
  projectId: string;
  members: TeamMemberAssignment[];
  createdAt: string;
  isSuggestedDemo?: boolean;
}

export interface Milestone {
  id: string;
  projectId: string;
  order: number;
  title: string;
  description: string;
  dueDate: string;
  status: MilestoneStatus;
}

export interface MentorshipRequest {
  id: string;
  projectId: string;
  facultyId: string;
  status: MentorshipStatus;
  requestedAt: string;
  note: string;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  roleScope: DemoRole | 'all';
}

export interface SkillGapItem {
  skillName: string;
  requiredProficiency: number;
  studentProficiency: number | null;
  weight: number;
  criticality: 'Must-have' | 'Nice-to-have';
  classification: SkillClassification;
  satisfaction: number; // 0 to 1
  supportingSkillUsed?: string;
  explanation: string;
}

export interface SkillCompatibilityResult {
  compatibilityScore: number; // 0-100 rounded to 1 decimal
  skillGaps: SkillGapItem[];
  counts: Record<SkillClassification, number>;
  criticalMissingSkills: string[];
  recommendedRole: string;
  roleRationale: string;
  improvementActions: string[];
}

export interface DifficultyFactor {
  label: string;
  score: number;
  weight: number;
  explanation: string;
}

export interface DifficultyBreakdown {
  score: number;
  tier: DifficultyTier;
  summary: string;
  factors: DifficultyFactor[];
}

export interface SuggestedTeamMember extends TeamMemberAssignment {
  student: Student;
  coveredSkills: string[];
  matchContributionScore: number;
}

export interface SuggestedTeamResult {
  projectId: string;
  suggestedName: string;
  members: SuggestedTeamMember[];
  overallCoveragePercent: number;
  coveredSkillNames: string[];
  uncoveredSkillNames: string[];
  rationale: string;
}

export interface MentorMatchResult {
  id: string;
  kind: 'Faculty' | 'Industry Mentor';
  name: string;
  subtitle: string;
  availability: string;
  experienceYears: number;
  compatibilityScore: number;
  matchedSkills: string[];
  explanation: string;
}
