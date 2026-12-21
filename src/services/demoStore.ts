import {
  INITIAL_ACTIVITY,
  INITIAL_APPLICATIONS,
  INITIAL_COMPANIES,
  INITIAL_FACULTY,
  INITIAL_INDUSTRY_MENTORS,
  INITIAL_MENTORSHIP_REQUESTS,
  INITIAL_MILESTONES,
  INITIAL_PROJECTS,
  INITIAL_STUDENTS,
  INITIAL_TEAMS,
} from '../data/demoData';
import type {
  ActivityItem,
  Application,
  Company,
  DemoRole,
  Faculty,
  IndustryMentor,
  MentorshipRequest,
  Milestone,
  Project,
  Student,
  Team,
} from '../types/domain';

export const DEMO_STORAGE_KEY = 'bridgelab_demo_state_v1';

export interface DemoStoreState {
  version: 1;
  currentRole: DemoRole | null;
  activeStudentId: string;
  activeCompanyId: string;
  activeFacultyId: string;
  students: Student[];
  companies: Company[];
  projects: Project[];
  faculty: Faculty[];
  industryMentors: IndustryMentor[];
  applications: Application[];
  teams: Team[];
  milestones: Milestone[];
  mentorshipRequests: MentorshipRequest[];
  activityFeed: ActivityItem[];
}

export function createInitialDemoState(): DemoStoreState {
  return {
    version: 1,
    currentRole: null,
    activeStudentId: INITIAL_STUDENTS[0].id,
    activeCompanyId: INITIAL_COMPANIES[0].id,
    activeFacultyId: INITIAL_FACULTY[0].id,
    students: structuredClone(INITIAL_STUDENTS),
    companies: structuredClone(INITIAL_COMPANIES),
    projects: structuredClone(INITIAL_PROJECTS),
    faculty: structuredClone(INITIAL_FACULTY),
    industryMentors: structuredClone(INITIAL_INDUSTRY_MENTORS),
    applications: structuredClone(INITIAL_APPLICATIONS),
    teams: structuredClone(INITIAL_TEAMS),
    milestones: structuredClone(INITIAL_MILESTONES),
    mentorshipRequests: structuredClone(INITIAL_MENTORSHIP_REQUESTS),
    activityFeed: structuredClone(INITIAL_ACTIVITY),
  };
}

export function loadDemoState(): DemoStoreState {
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return createInitialDemoState();
    const parsed = JSON.parse(raw) as Partial<DemoStoreState>;
    if (parsed.version !== 1 || !Array.isArray(parsed.projects) || !Array.isArray(parsed.students)) {
      return createInitialDemoState();
    }
    return {
      ...createInitialDemoState(),
      ...parsed,
    };
  } catch {
    return createInitialDemoState();
  }
}

export function saveDemoState(state: DemoStoreState): void {
  try {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in constrained environments
  }
}

export function clearDemoState(): DemoStoreState {
  try {
    window.localStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // Ignore
  }
  return createInitialDemoState();
}
