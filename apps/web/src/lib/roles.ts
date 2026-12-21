export type UserRole = "company" | "professor" | "student";

export interface RolePortalConfig {
  id: UserRole;
  navLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  emailHelper: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  submitLabel: string;
}

export const ROLE_ORDER: UserRole[] = ["company", "professor", "student"];

export const ROLE_CONFIGS: Record<UserRole, RolePortalConfig> = {
  company: {
    id: "company",
    navLabel: "Sign in as Company",
    shortLabel: "Company",
    title: "Sign in as Company",
    subtitle: "Access your organization portal to manage problem statements and student teams.",
    emailLabel: "Company Email ID",
    emailPlaceholder: "name@company.com",
    emailHelper: "Enter your corporate or organization email ID.",
    passwordLabel: "Password",
    passwordPlaceholder: "Password",
    submitLabel: "Sign in",
  },
  professor: {
    id: "professor",
    navLabel: "Login as Professor",
    shortLabel: "Professor",
    title: "Login as Professor",
    subtitle: "Sign in to supervise cohorts, endorse verified skills, and mentor projects.",
    emailLabel: "Professional Email ID",
    emailPlaceholder: "professor@university.edu",
    emailHelper: "Enter your official faculty or institutional email ID.",
    passwordLabel: "Password",
    passwordPlaceholder: "Password",
    submitLabel: "Sign in",
  },
  student: {
    id: "student",
    navLabel: "Login as Student",
    shortLabel: "Student",
    title: "Login as Student",
    subtitle: "Explore industry challenges, collaborate in teams, and track milestones.",
    emailLabel: "Student Email ID",
    emailPlaceholder: "student@university.edu",
    emailHelper: "Enter your registered student email ID.",
    passwordLabel: "Password",
    passwordPlaceholder: "Password",
    submitLabel: "Sign in",
  },
};

export function parseRole(value: string | string[] | undefined): UserRole {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "company" || raw === "professor" || raw === "student") {
    return raw;
  }
  return "company";
}
