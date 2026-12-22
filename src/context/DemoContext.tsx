import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  clearDemoState,
  createInitialDemoState,
  loadDemoState,
  saveDemoState,
  type DemoStoreState,
} from '../services/demoStore';
import type {
  ApplicationStatus,
  Company,
  DemoRole,
  Faculty,
  MentorshipStatus,
  Milestone,
  MilestoneStatus,
  Project,
  Student,
  Team,
  TeamMemberAssignment,
} from '../types/domain';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'success' | 'info' | 'warning';
}

interface DemoContextValue {
  state: DemoStoreState;
  activeStudent: Student;
  activeCompany: Company;
  activeFaculty: Faculty;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  setRole: (role: DemoRole | null) => void;
  setActiveStudentId: (studentId: string) => void;
  setActiveCompanyId: (companyId: string) => void;
  setActiveFacultyId: (facultyId: string) => void;
  applyToProject: (projectId: string, note?: string) => boolean;
  withdrawApplication: (applicationId: string) => void;
  createProject: (
    draft: Omit<Project, 'id' | 'createdAt' | 'status' | 'companyId'> & {
      companyId?: string;
    }
  ) => Project;
  updateApplicantStatus: (applicationId: string, status: ApplicationStatus) => void;
  createTeamFromSuggestion: (
    projectId: string,
    teamName: string,
    members: TeamMemberAssignment[]
  ) => Team;
  addMemberToTeam: (teamId: string, member: TeamMemberAssignment) => void;
  removeMemberFromTeam: (teamId: string, studentId: string) => void;
  updateMilestoneStatus: (milestoneId: string, status: MilestoneStatus) => void;
  updateStudentProfile: (studentId: string, patch: Partial<Student>) => void;
  updateCompanyProfile: (companyId: string, patch: Partial<Company>) => void;
  updateFacultyProfile: (facultyId: string, patch: Partial<Faculty>) => void;
  respondToMentorshipRequest: (
    requestId: string,
    status: MentorshipStatus,
    note?: string
  ) => void;
  requestOrOfferMentorship: (projectId: string, facultyId: string, note?: string) => void;
  updateMentorshipNote: (requestId: string, note: string) => void;
  registerSimulatedUser: (params: {
    role: DemoRole;
    name: string;
    email: string;
    organization: string;
    phone?: string;
    location?: string;
    bio?: string;
    linkedinUrl?: string;
    githubUrl?: string;
    portfolioUrl?: string;
    resumeFileName?: string;
    degree?: string;
    year?: string;
    skills?: string[];
    industry?: string;
    website?: string;
    department?: string;
    experienceYears?: number;
    availability?: Faculty['availability'];
    researchInterests?: string[];
  }) => void;
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function createDefaultMilestonesForProject(projectId: string): Milestone[] {
  const titles = [
    { title: 'Requirement analysis', desc: 'Confirm problem scope, metrics, and data access.' },
    { title: 'Dataset preparation', desc: 'Clean inputs, label edge cases, and establish splits.' },
    { title: 'Model development', desc: 'Build baseline architecture and iterate on metrics.' },
    { title: 'Testing and evaluation', desc: 'Validate robustness, latency, and error modes.' },
    { title: 'Final presentation', desc: 'Present deliverables to industry and faculty mentors.' },
  ];

  return titles.map((item, idx) => ({
    id: `ms-${projectId}-${idx + 1}`,
    projectId,
    order: idx + 1,
    title: item.title,
    description: item.desc,
    dueDate: `2027-0${Math.min(9, idx + 2)}-15`,
    status: idx === 0 ? 'In Progress' : 'Not Started',
  }));
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoStoreState>(() => loadDemoState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveDemoState(state);
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const activeStudent = useMemo(
    () => state.students.find((s) => s.id === state.activeStudentId) ?? state.students[0],
    [state.students, state.activeStudentId]
  );

  const activeCompany = useMemo(
    () => state.companies.find((c) => c.id === state.activeCompanyId) ?? state.companies[0],
    [state.companies, state.activeCompanyId]
  );

  const activeFaculty = useMemo(
    () => state.faculty.find((f) => f.id === state.activeFacultyId) ?? state.faculty[0],
    [state.faculty, state.activeFacultyId]
  );

  const setRole = useCallback((role: DemoRole | null) => {
    setState((prev) => ({ ...prev, currentRole: role }));
  }, []);

  const setActiveStudentId = useCallback((studentId: string) => {
    setState((prev) => ({ ...prev, activeStudentId: studentId }));
  }, []);

  const setActiveCompanyId = useCallback((companyId: string) => {
    setState((prev) => ({ ...prev, activeCompanyId: companyId }));
  }, []);

  const setActiveFacultyId = useCallback((facultyId: string) => {
    setState((prev) => ({ ...prev, activeFacultyId: facultyId }));
  }, []);

  const applyToProject = useCallback(
    (projectId: string, note?: string): boolean => {
      const alreadyApplied = state.applications.some(
        (a) => a.projectId === projectId && a.studentId === state.activeStudentId
      );
      if (alreadyApplied) {
        pushToast('Already applied', 'You have already applied to this project.', 'info');
        return false;
      }

      const project = state.projects.find((p) => p.id === projectId);
      const student = state.students.find((s) => s.id === state.activeStudentId);
      const newApp = {
        id: `app-${Date.now()}`,
        projectId,
        studentId: state.activeStudentId,
        appliedAt: new Date().toISOString().slice(0, 10),
        status: 'Submitted' as const,
        note:
          note?.trim() ||
          'Applied via Project Bridge skill compatibility review.',
      };

      setState((prev) => {
        if (
          prev.applications.some(
            (a) => a.projectId === projectId && a.studentId === prev.activeStudentId
          )
        ) {
          return prev;
        }
        return {
          ...prev,
          applications: [newApp, ...prev.applications],
          activityFeed: [
            {
              id: `act-${Date.now()}`,
              actor: student?.name ?? 'Student',
              action: 'applied to',
              target: project?.title ?? 'Project',
              timestamp: 'Just now',
              roleScope: 'all',
            },
            ...prev.activityFeed,
          ],
        };
      });
      pushToast('Application submitted', 'Added to My Applications and saved locally.');
      return true;
    },
    [pushToast, state.applications, state.activeStudentId, state.projects, state.students]
  );

  const withdrawApplication = useCallback(
    (applicationId: string) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.filter((a) => a.id !== applicationId),
      }));
      pushToast('Application withdrawn', 'Your application has been removed.', 'info');
    },
    [pushToast]
  );

  const createProject = useCallback(
    (
      draft: Omit<Project, 'id' | 'createdAt' | 'status' | 'companyId'> & {
        companyId?: string;
      }
    ): Project => {
      const id = `proj-${Date.now()}`;
      const newProject: Project = {
        ...draft,
        id,
        companyId: draft.companyId ?? state.activeCompanyId,
        status: 'Open',
        createdAt: new Date().toISOString().slice(0, 10),
      };

      const defaultMilestones = createDefaultMilestonesForProject(id);

      setState((prev) => {
        const company = prev.companies.find((c) => c.id === newProject.companyId);
        return {
          ...prev,
          projects: [newProject, ...prev.projects],
          milestones: [...prev.milestones, ...defaultMilestones],
          activityFeed: [
            {
              id: `act-${Date.now()}`,
              actor: company?.name ?? 'Partner Company',
              action: 'published challenge',
              target: newProject.title,
              timestamp: 'Just now',
              roleScope: 'all',
            },
            ...prev.activityFeed,
          ],
        };
      });

      pushToast('Project published', `${newProject.title} is now live in project discovery.`);
      return newProject;
    },
    [pushToast, state.activeCompanyId]
  );

  const updateApplicantStatus = useCallback(
    (applicationId: string, status: ApplicationStatus) => {
      setState((prev) => {
        const app = prev.applications.find((a) => a.id === applicationId);
        const student = prev.students.find((s) => s.id === app?.studentId);
        const project = prev.projects.find((p) => p.id === app?.projectId);
        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === applicationId ? { ...a, status } : a
          ),
          activityFeed: [
            {
              id: `act-${Date.now()}`,
              actor: student?.name ?? 'Applicant',
              action: `marked ${status.toLowerCase()} for`,
              target: project?.title ?? 'Project',
              timestamp: 'Just now',
              roleScope: 'all',
            },
            ...prev.activityFeed,
          ],
        };
      });
      pushToast('Applicant updated', `Status changed to ${status}.`);
    },
    [pushToast]
  );

  const createTeamFromSuggestion = useCallback(
    (projectId: string, teamName: string, members: TeamMemberAssignment[]): Team => {
      const team: Team = {
        id: `team-${Date.now()}`,
        name: teamName.trim() || 'Collaborative Cohort',
        projectId,
        members,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => {
        const project = prev.projects.find((p) => p.id === projectId);
        return {
          ...prev,
          teams: [team, ...prev.teams],
          projects: prev.projects.map((p) =>
            p.id === projectId && p.status === 'Open' ? { ...p, status: 'Active' } : p
          ),
          activityFeed: [
            {
              id: `act-${Date.now()}`,
              actor: team.name,
              action: 'was formed for',
              target: project?.title ?? 'Project',
              timestamp: 'Just now',
              roleScope: 'all',
            },
            ...prev.activityFeed,
          ],
        };
      });
      pushToast('Team created', `${team.name} saved with ${members.length} members.`);
      return team;
    },
    [pushToast]
  );

  const addMemberToTeam = useCallback(
    (teamId: string, member: TeamMemberAssignment) => {
      setState((prev) => ({
        ...prev,
        teams: prev.teams.map((t) =>
          t.id === teamId && !t.members.some((m) => m.studentId === member.studentId)
            ? { ...t, members: [...t.members, member] }
            : t
        ),
      }));
      pushToast('Member added', 'Team skill coverage recalculated.');
    },
    [pushToast]
  );

  const removeMemberFromTeam = useCallback(
    (teamId: string, studentId: string) => {
      setState((prev) => ({
        ...prev,
        teams: prev.teams.map((t) =>
          t.id === teamId
            ? { ...t, members: t.members.filter((m) => m.studentId !== studentId) }
            : t
        ),
      }));
      pushToast('Member removed', 'Team roster updated.', 'info');
    },
    [pushToast]
  );

  const updateMilestoneStatus = useCallback(
    (milestoneId: string, status: MilestoneStatus) => {
      setState((prev) => ({
        ...prev,
        milestones: prev.milestones.map((m) =>
          m.id === milestoneId ? { ...m, status } : m
        ),
      }));
      pushToast('Milestone updated', `Milestone status set to ${status}.`);
    },
    [pushToast]
  );

  const updateStudentProfile = useCallback(
    (studentId: string, patch: Partial<Student>) => {
      setState((prev) => ({
        ...prev,
        students: prev.students.map((s) => (s.id === studentId ? { ...s, ...patch } : s)),
      }));
      pushToast('Profile saved', 'Compatibility scores recalculated from updated skills.');
    },
    [pushToast]
  );

  const updateCompanyProfile = useCallback(
    (companyId: string, patch: Partial<Company>) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((c) => (c.id === companyId ? { ...c, ...patch } : c)),
      }));
      pushToast('Company profile saved', 'Changes persisted in local demo state.');
    },
    [pushToast]
  );

  const updateFacultyProfile = useCallback(
    (facultyId: string, patch: Partial<Faculty>) => {
      setState((prev) => ({
        ...prev,
        faculty: prev.faculty.map((f) => (f.id === facultyId ? { ...f, ...patch } : f)),
      }));
      pushToast('Faculty expertise saved', 'Project expertise matches updated.');
    },
    [pushToast]
  );

  const respondToMentorshipRequest = useCallback(
    (requestId: string, status: MentorshipStatus, note?: string) => {
      setState((prev) => ({
        ...prev,
        mentorshipRequests: prev.mentorshipRequests.map((mr) =>
          mr.id === requestId
            ? { ...mr, status, note: note !== undefined ? note : mr.note }
            : mr
        ),
      }));
      pushToast(
        status === 'Accepted' ? 'Mentorship accepted' : 'Mentorship declined',
        status === 'Accepted'
          ? 'Project added to My Mentorships.'
          : 'Request status updated.',
        status === 'Accepted' ? 'success' : 'info'
      );
    },
    [pushToast]
  );

  const requestOrOfferMentorship = useCallback(
    (projectId: string, facultyId: string, note?: string) => {
      setState((prev) => {
        const existing = prev.mentorshipRequests.find(
          (mr) => mr.projectId === projectId && mr.facultyId === facultyId
        );
        if (existing) {
          return {
            ...prev,
            mentorshipRequests: prev.mentorshipRequests.map((mr) =>
              mr.id === existing.id
                ? { ...mr, status: 'Accepted', note: note ?? mr.note }
                : mr
            ),
          };
        }
        return {
          ...prev,
          mentorshipRequests: [
            {
              id: `mr-${Date.now()}`,
              projectId,
              facultyId,
              status: 'Accepted',
              requestedAt: new Date().toISOString().slice(0, 10),
              note: note?.trim() || 'Joined project as academic mentor.',
            },
            ...prev.mentorshipRequests,
          ],
        };
      });
      pushToast('Mentorship confirmed', 'You are now mentoring this project.');
    },
    [pushToast]
  );

  const updateMentorshipNote = useCallback(
    (requestId: string, note: string) => {
      setState((prev) => ({
        ...prev,
        mentorshipRequests: prev.mentorshipRequests.map((mr) =>
          mr.id === requestId ? { ...mr, note } : mr
        ),
      }));
      pushToast('Mentorship note saved', 'Notes updated for this cohort.');
    },
    [pushToast]
  );

  const registerSimulatedUser = useCallback(
    ({
      role,
      name,
      email,
      organization,
      phone,
      location,
      bio,
      linkedinUrl,
      githubUrl,
      portfolioUrl,
      resumeFileName,
      degree,
      year,
      skills,
      industry,
      website,
      department,
      experienceYears,
      availability,
      researchInterests,
    }: {
      role: DemoRole;
      name: string;
      email: string;
      organization: string;
      phone?: string;
      location?: string;
      bio?: string;
      linkedinUrl?: string;
      githubUrl?: string;
      portfolioUrl?: string;
      resumeFileName?: string;
      degree?: string;
      year?: string;
      skills?: string[];
      industry?: string;
      website?: string;
      department?: string;
      experienceYears?: number;
      availability?: Faculty['availability'];
      researchInterests?: string[];
    }) => {
      setState((prev) => {
        if (role === 'student') {
          const updated = prev.students.map((s) => {
            if (s.id !== prev.activeStudentId) return s;
            const existingMap = new Map(s.skills.map((sk) => [sk.skillName, sk]));
            const nextSkills =
              skills && skills.length > 0
                ? skills.map(
                    (skName) =>
                      existingMap.get(skName) ?? { skillName: skName, proficiency: 75 }
                  )
                : s.skills;

            return {
              ...s,
              name: name.trim() || s.name,
              email: email.trim() || s.email,
              phone: phone?.trim() || s.phone,
              location: location?.trim() || s.location,
              institution: organization.trim() || s.institution,
              degree: degree?.trim() || s.degree,
              year: year?.trim() || s.year,
              bio: bio?.trim() || s.bio,
              linkedinUrl: linkedinUrl?.trim() || s.linkedinUrl,
              githubUrl: githubUrl?.trim() || s.githubUrl,
              portfolioUrl: portfolioUrl?.trim() || githubUrl?.trim() || s.portfolioUrl,
              resumeFileName: resumeFileName || s.resumeFileName,
              skills: nextSkills,
              avatarInitials:
                name
                  .trim()
                  .split(/\s+/)
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase() || s.avatarInitials,
            };
          });
          return { ...prev, currentRole: 'student', students: updated };
        }
        if (role === 'company') {
          const updated = prev.companies.map((c) =>
            c.id === prev.activeCompanyId
              ? {
                  ...c,
                  name: organization.trim() || name.trim() || c.name,
                  contactName: name.trim() || c.contactName,
                  contactEmail: email.trim() || c.contactEmail,
                  phone: phone?.trim() || c.phone,
                  industry: industry?.trim() || c.industry,
                  location: location?.trim() || c.location,
                  website: website?.trim() || c.website,
                  linkedinUrl: linkedinUrl?.trim() || c.linkedinUrl,
                  githubUrl: githubUrl?.trim() || c.githubUrl,
                  briefFileName: resumeFileName || c.briefFileName,
                  description: bio?.trim() || c.description,
                  logoInitials:
                    (organization || name)
                      .trim()
                      .split(/\s+/)
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase() || c.logoInitials,
                }
              : c
          );
          return { ...prev, currentRole: 'company', companies: updated };
        }
        const updated = prev.faculty.map((f) =>
          f.id === prev.activeFacultyId
            ? {
                ...f,
                name: name.trim() || f.name,
                email: email.trim() || f.email,
                phone: phone?.trim() || f.phone,
                location: location?.trim() || f.location,
                institution: organization.trim() || f.institution,
                department: department?.trim() || f.department,
                experienceYears: experienceYears ?? f.experienceYears,
                availability: availability ?? f.availability,
                bio: bio?.trim() || f.bio,
                linkedinUrl: linkedinUrl?.trim() || f.linkedinUrl,
                githubUrl: githubUrl?.trim() || f.githubUrl,
                resumeFileName: resumeFileName || f.resumeFileName,
                researchInterests:
                  researchInterests && researchInterests.length > 0
                    ? researchInterests
                    : f.researchInterests,
              }
            : f
        );
        return { ...prev, currentRole: 'faculty', faculty: updated };
      });
    },
    []
  );

  const resetDemoData = useCallback(() => {
    const fresh = clearDemoState();
    setState((prev) => ({
      ...createInitialDemoState(),
      ...fresh,
      currentRole: prev.currentRole,
    }));
    pushToast('Demo data reset', 'Restored initial synthetic dataset.', 'info');
  }, [pushToast]);

  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      activeStudent,
      activeCompany,
      activeFaculty,
      toasts,
      dismissToast,
      pushToast,
      setRole,
      setActiveStudentId,
      setActiveCompanyId,
      setActiveFacultyId,
      applyToProject,
      withdrawApplication,
      createProject,
      updateApplicantStatus,
      createTeamFromSuggestion,
      addMemberToTeam,
      removeMemberFromTeam,
      updateMilestoneStatus,
      updateStudentProfile,
      updateCompanyProfile,
      updateFacultyProfile,
      respondToMentorshipRequest,
      requestOrOfferMentorship,
      updateMentorshipNote,
      registerSimulatedUser,
      resetDemoData,
    }),
    [
      state,
      activeStudent,
      activeCompany,
      activeFaculty,
      toasts,
      dismissToast,
      pushToast,
      setRole,
      setActiveStudentId,
      setActiveCompanyId,
      setActiveFacultyId,
      applyToProject,
      withdrawApplication,
      createProject,
      updateApplicantStatus,
      createTeamFromSuggestion,
      addMemberToTeam,
      removeMemberFromTeam,
      updateMilestoneStatus,
      updateStudentProfile,
      updateCompanyProfile,
      updateFacultyProfile,
      respondToMentorshipRequest,
      requestOrOfferMentorship,
      updateMentorshipNote,
      registerSimulatedUser,
      resetDemoData,
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider');
  return ctx;
}
