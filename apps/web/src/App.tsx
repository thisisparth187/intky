import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import LandingPage from "@/app/(public)/page";
import LoginPage from "@/app/(public)/login/page";
import OnboardingPage from "@/app/(public)/onboarding/page";

import CompanyDashboardPage from "@/app/(company)/company/dashboard/page";
import CompanyProblemsPage from "@/app/(company)/company/problems/page";
import NewCompanyProblemPage from "@/app/(company)/company/problems/new/page";
import CompanyProblemDetailPage from "@/app/(company)/company/problems/[id]/page";
import CompanyProfilePage from "@/app/(company)/company/profile/page";
import CompanyShortlistPage from "@/app/(company)/company/shortlist/page";

import MentorDashboardPage from "@/app/(mentor)/mentor/dashboard/page";
import MentorProblemDetailPage from "@/app/(mentor)/mentor/problems/[id]/page";
import MentorApplicationsPage from "@/app/(mentor)/mentor/applications/page";
import MentorEndorsementsPage from "@/app/(mentor)/mentor/endorsements/page";
import MentorProfilePage from "@/app/(mentor)/mentor/profile/page";
import MentorTeamsPage from "@/app/(mentor)/mentor/teams/page";

import StudentDashboardPage from "@/app/(student)/student/dashboard/page";
import StudentApplicationsPage from "@/app/(student)/student/applications/page";
import StudentProfilePage from "@/app/(student)/student/profile/page";
import StudentRecommendationsPage from "@/app/(student)/student/recommendations/page";
import StudentTeamPage from "@/app/(student)/student/team/page";

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />

      {/* Company Portal Routes */}
      <Route path="/company/dashboard" element={<CompanyDashboardPage />} />
      <Route path="/company/problems" element={<CompanyProblemsPage />} />
      <Route path="/company/problems/new" element={<NewCompanyProblemPage />} />
      <Route path="/company/problems/:id" element={<CompanyProblemDetailPage />} />
      <Route path="/company/profile" element={<CompanyProfilePage />} />
      <Route path="/company/shortlist" element={<CompanyShortlistPage />} />

      {/* Professor / Mentor Portal Routes */}
      <Route path="/mentor/dashboard" element={<MentorDashboardPage />} />
      <Route path="/mentor/problems/:id" element={<MentorProblemDetailPage />} />
      <Route path="/mentor/applications" element={<MentorApplicationsPage />} />
      <Route path="/mentor/endorsements" element={<MentorEndorsementsPage />} />
      <Route path="/mentor/profile" element={<MentorProfilePage />} />
      <Route path="/mentor/teams" element={<MentorTeamsPage />} />

      {/* Student Portal Routes */}
      <Route path="/student/dashboard" element={<StudentDashboardPage />} />
      <Route path="/student/applications" element={<StudentApplicationsPage />} />
      <Route path="/student/profile" element={<StudentProfilePage />} />
      <Route path="/student/recommendations" element={<StudentRecommendationsPage />} />
      <Route path="/student/team" element={<StudentTeamPage />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
