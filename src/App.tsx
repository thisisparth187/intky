import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastContainer } from './components/common/ToastContainer';
import { DemoProvider, useDemo } from './context/DemoContext';
import { LandingPage } from './pages/public/LandingPage';
import type { DemoRole } from './types/domain';

const LoginPage = lazy(() =>
  import('./pages/public/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('./pages/public/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const OnboardingPage = lazy(() =>
  import('./pages/public/OnboardingPage').then((m) => ({ default: m.OnboardingPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const StudentDashboardPage = lazy(() =>
  import('./pages/student/StudentDashboardPage').then((m) => ({
    default: m.StudentDashboardPage,
  }))
);
const StudentProjectsPage = lazy(() =>
  import('./pages/student/StudentProjectsPage').then((m) => ({
    default: m.StudentProjectsPage,
  }))
);
const StudentProjectDetailPage = lazy(() =>
  import('./pages/student/StudentProjectDetailPage').then((m) => ({
    default: m.StudentProjectDetailPage,
  }))
);
const StudentApplicationsPage = lazy(() =>
  import('./pages/student/StudentApplicationsPage').then((m) => ({
    default: m.StudentApplicationsPage,
  }))
);
const StudentTeamsPage = lazy(() =>
  import('./pages/student/StudentTeamsPage').then((m) => ({
    default: m.StudentTeamsPage,
  }))
);
const StudentProfilePage = lazy(() =>
  import('./pages/student/StudentProfilePage').then((m) => ({
    default: m.StudentProfilePage,
  }))
);

const CompanyDashboardPage = lazy(() =>
  import('./pages/company/CompanyDashboardPage').then((m) => ({
    default: m.CompanyDashboardPage,
  }))
);
const CompanyProjectsPage = lazy(() =>
  import('./pages/company/CompanyProjectsPage').then((m) => ({
    default: m.CompanyProjectsPage,
  }))
);
const CompanyNewProjectPage = lazy(() =>
  import('./pages/company/CompanyNewProjectPage').then((m) => ({
    default: m.CompanyNewProjectPage,
  }))
);
const CompanyProjectDetailPage = lazy(() =>
  import('./pages/company/CompanyProjectDetailPage').then((m) => ({
    default: m.CompanyProjectDetailPage,
  }))
);
const CompanyApplicantsPage = lazy(() =>
  import('./pages/company/CompanyApplicantsPage').then((m) => ({
    default: m.CompanyApplicantsPage,
  }))
);
const CompanyProfilePage = lazy(() =>
  import('./pages/company/CompanyProfilePage').then((m) => ({
    default: m.CompanyProfilePage,
  }))
);

const FacultyDashboardPage = lazy(() =>
  import('./pages/faculty/FacultyDashboardPage').then((m) => ({
    default: m.FacultyDashboardPage,
  }))
);
const FacultyProjectsPage = lazy(() =>
  import('./pages/faculty/FacultyProjectsPage').then((m) => ({
    default: m.FacultyProjectsPage,
  }))
);
const FacultyMentorshipsPage = lazy(() =>
  import('./pages/faculty/FacultyMentorshipsPage').then((m) => ({
    default: m.FacultyMentorshipsPage,
  }))
);
const FacultyExpertisePage = lazy(() =>
  import('./pages/faculty/FacultyExpertisePage').then((m) => ({
    default: m.FacultyExpertisePage,
  }))
);
const FacultyProfilePage = lazy(() =>
  import('./pages/faculty/FacultyProfilePage').then((m) => ({
    default: m.FacultyProfilePage,
  }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function RoleRoute({
  role,
  children,
}: {
  role: DemoRole;
  children: React.ReactNode;
}) {
  const { state, setRole } = useDemo();

  useEffect(() => {
    if (state.currentRole !== role) {
      setRole(role);
    }
  }, [state.currentRole, role, setRole]);

  return <>{children}</>;
}

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#FAF8FA] flex items-center justify-center p-6">
      <div className="rounded-2xl bg-white border border-[#EEE9EF] px-6 py-4 text-sm text-[#77717D]">
        Loading workspace...
      </div>
    </div>
  );
}

export function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />

            {/* Student Workspace */}
            <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
            <Route
              path="/student/dashboard"
              element={
                <RoleRoute role="student">
                  <StudentDashboardPage />
                </RoleRoute>
              }
            />
            <Route
              path="/student/projects"
              element={
                <RoleRoute role="student">
                  <StudentProjectsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/student/projects/:projectId"
              element={
                <RoleRoute role="student">
                  <StudentProjectDetailPage />
                </RoleRoute>
              }
            />
            <Route
              path="/student/applications"
              element={
                <RoleRoute role="student">
                  <StudentApplicationsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/student/teams"
              element={
                <RoleRoute role="student">
                  <StudentTeamsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <RoleRoute role="student">
                  <StudentProfilePage />
                </RoleRoute>
              }
            />

            {/* Company Workspace */}
            <Route path="/company" element={<Navigate to="/company/dashboard" replace />} />
            <Route
              path="/company/dashboard"
              element={
                <RoleRoute role="company">
                  <CompanyDashboardPage />
                </RoleRoute>
              }
            />
            <Route
              path="/company/projects"
              element={
                <RoleRoute role="company">
                  <CompanyProjectsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/company/projects/new"
              element={
                <RoleRoute role="company">
                  <CompanyNewProjectPage />
                </RoleRoute>
              }
            />
            <Route
              path="/company/projects/:projectId"
              element={
                <RoleRoute role="company">
                  <CompanyProjectDetailPage />
                </RoleRoute>
              }
            />
            <Route
              path="/company/projects/:projectId/applicants"
              element={
                <RoleRoute role="company">
                  <CompanyApplicantsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/company/applicants"
              element={
                <RoleRoute role="company">
                  <CompanyApplicantsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/company/profile"
              element={
                <RoleRoute role="company">
                  <CompanyProfilePage />
                </RoleRoute>
              }
            />

            {/* Faculty Workspace */}
            <Route path="/faculty" element={<Navigate to="/faculty/dashboard" replace />} />
            <Route
              path="/faculty/dashboard"
              element={
                <RoleRoute role="faculty">
                  <FacultyDashboardPage />
                </RoleRoute>
              }
            />
            <Route
              path="/faculty/projects"
              element={
                <RoleRoute role="faculty">
                  <FacultyProjectsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/faculty/mentorships"
              element={
                <RoleRoute role="faculty">
                  <FacultyMentorshipsPage />
                </RoleRoute>
              }
            />
            <Route
              path="/faculty/expertise"
              element={
                <RoleRoute role="faculty">
                  <FacultyExpertisePage />
                </RoleRoute>
              }
            />
            <Route
              path="/faculty/profile"
              element={
                <RoleRoute role="faculty">
                  <FacultyProfilePage />
                </RoleRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <ToastContainer />
      </BrowserRouter>
    </DemoProvider>
  );
}

export default App;
