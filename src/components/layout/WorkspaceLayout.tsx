import {
  Bell,
  Briefcase,
  CheckSquare,
  Compass,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  RotateCcw,
  Award,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import type { DemoRole } from '../../types/domain';
import { BrandLogo } from '../common/BrandLogo';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STUDENT_NAV: NavItem[] = [
  { label: 'Overview', to: '/student/dashboard', icon: LayoutDashboard },
  { label: 'Explore Projects', to: '/student/projects', icon: Compass },
  { label: 'My Applications', to: '/student/applications', icon: CheckSquare },
  { label: 'My Teams', to: '/student/teams', icon: Users },
  { label: 'My Skills & Profile', to: '/student/profile', icon: UserCircle },
];

const COMPANY_NAV: NavItem[] = [
  { label: 'Overview', to: '/company/dashboard', icon: LayoutDashboard },
  { label: 'My Projects', to: '/company/projects', icon: FolderKanban },
  { label: 'Post a Project', to: '/company/projects/new', icon: PlusCircle },
  { label: 'Applicants', to: '/company/applicants', icon: Users },
  { label: 'Company Profile', to: '/company/profile', icon: Briefcase },
];

const FACULTY_NAV: NavItem[] = [
  { label: 'Overview', to: '/faculty/dashboard', icon: LayoutDashboard },
  { label: 'Discover Projects', to: '/faculty/projects', icon: Compass },
  { label: 'My Mentorships', to: '/faculty/mentorships', icon: GraduationCap },
  { label: 'My Expertise', to: '/faculty/expertise', icon: Award },
  { label: 'Profile', to: '/faculty/profile', icon: UserCircle },
];

export function WorkspaceLayout({
  role,
  children,
}: {
  role: DemoRole;
  children: React.ReactNode;
}) {
  const {
    state,
    activeStudent,
    activeCompany,
    activeFaculty,
    setRole,
    resetDemoData,
  } = useDemo();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navItems =
    role === 'student'
      ? STUDENT_NAV
      : role === 'company'
        ? COMPANY_NAV
        : FACULTY_NAV;

  const currentPersonaName =
    role === 'student'
      ? activeStudent.name
      : role === 'company'
        ? activeCompany.name
        : activeFaculty.name;

  const currentPersonaSub =
    role === 'student'
      ? `${activeStudent.year} · ${activeStudent.institution}`
      : role === 'company'
        ? activeCompany.industry
        : activeFaculty.department;

  const currentInitials =
    role === 'student'
      ? activeStudent.avatarInitials
      : role === 'company'
        ? activeCompany.logoInitials
        : activeFaculty.name
            .split(' ')
            .slice(0, 2)
            .map((p) => p[0])
            .join('');

  const handleRoleSwitch = (nextRole: DemoRole) => {
    setRole(nextRole);
    setMobileMenuOpen(false);
    if (nextRole === 'student') navigate('/student/dashboard');
    if (nextRole === 'company') navigate('/company/dashboard');
    if (nextRole === 'faculty') navigate('/faculty/dashboard');
  };

  const handleExitDemo = () => {
    setRole(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FAF8FA] text-[#18151C] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[#EEE9EF] bg-white z-30">
        <div className="flex h-16 items-center justify-between px-5 border-b border-[#EEE9EF]">
          <BrandLogo to="/" />
        </div>

        <div className="px-4 pt-4 pb-2">
          <div className="rounded-xl bg-[#FDF9FC] border border-[#F7D6E6] px-3 py-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B83B7B]">
              Demo Mode
            </span>
            <span className="text-[11px] text-[#77717D] capitalize">{role}</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto" aria-label="Workspace navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to.endsWith('dashboard') || item.to.endsWith('projects')}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FCE4EF] text-[#B83B7B]'
                      : 'text-[#5B5561] hover:bg-[#FAF8FA] hover:text-[#18151C]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Demo Controls */}
        <div className="p-3 border-t border-[#EEE9EF] space-y-2">
          <p className="px-2 text-[11px] font-medium uppercase tracking-wider text-[#77717D]">
            Switch Demo Role
          </p>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#FAF8FA] p-1 border border-[#EEE9EF]">
            {(['student', 'company', 'faculty'] as DemoRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleSwitch(r)}
                className={`rounded-lg py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${
                  role === r
                    ? 'bg-white text-[#D94F96] shadow-xs border border-[#EEE9EF]'
                    : 'text-[#77717D] hover:text-[#18151C]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-[#77717D] hover:bg-[#FAF8FA] hover:text-[#18151C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data
            </button>
            <button
              type="button"
              onClick={handleExitDemo}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-[#77717D] hover:bg-[#FAF8FA] hover:text-[#18151C] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Public Site
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Compact Top Header */}
        <header className="sticky top-0 z-20 h-16 border-b border-[#EEE9EF] bg-white/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open workspace menu"
              className="lg:hidden rounded-xl p-2 text-[#18151C] hover:bg-[#FAF8FA]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="lg:hidden">
              <BrandLogo to="/" compact />
            </div>
            <span className="hidden sm:inline-flex items-center rounded-md border border-[#E4DCF9] bg-[#F5F2FC] px-2.5 py-1 text-[11px] font-medium text-[#5A45A2]">
              Demo Mode · {role === 'student' ? 'Student' : role === 'company' ? 'Company' : 'Faculty'} Workspace
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Compact Role Switcher on Tablet/Mobile */}
            <div className="hidden sm:flex lg:hidden items-center gap-1 rounded-full bg-[#FAF8FA] border border-[#EEE9EF] p-0.5">
              {(['student', 'company', 'faculty'] as DemoRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleSwitch(r)}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                    role === r
                      ? 'bg-[#FCE4EF] text-[#B83B7B]'
                      : 'text-[#77717D]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationsOpen((v) => !v)}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className="relative rounded-full p-2 text-[#5B5561] hover:bg-[#FAF8FA] border border-transparent hover:border-[#EEE9EF] transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#E96BA8]" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-[#EEE9EF] shadow-xl p-4 z-40">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#18151C]">
                      Recent Demo Activity
                    </p>
                    <button
                      type="button"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-xs text-[#77717D] hover:text-[#18151C]"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {state.activityFeed.slice(0, 5).map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-2.5 text-xs"
                      >
                        <p className="text-[#18151C]">
                          <span className="font-semibold">{item.actor}</span> {item.action}{' '}
                          <span className="font-medium text-[#D94F96]">{item.target}</span>
                        </p>
                        <p className="text-[11px] text-[#77717D] mt-1">{item.timestamp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Active Persona Pill */}
            <Link
              to={`/${role}/profile`}
              className="flex items-center gap-2.5 rounded-full border border-[#EEE9EF] bg-white hover:bg-[#FAF8FA] pl-1.5 pr-3 py-1 transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#FCE4EF] to-[#EEE8FB] text-xs font-semibold text-[#18151C]">
                {currentInitials}
              </span>
              <div className="hidden md:block text-left max-w-[160px]">
                <p className="text-xs font-semibold text-[#18151C] truncate">
                  {currentPersonaName}
                </p>
                <p className="text-[11px] text-[#77717D] truncate">{currentPersonaSub}</p>
              </div>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-7 pb-20 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#18151C]/30 backdrop-blur-xs flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-white h-full border-r border-[#EEE9EF] flex flex-col p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EEE9EF]">
              <BrandLogo to="/" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#77717D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-[#FCE4EF] text-[#B83B7B]'
                          : 'text-[#5B5561] hover:bg-[#FAF8FA]'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#EEE9EF] space-y-3">
              <p className="text-xs font-medium text-[#77717D]">Switch Demo Role</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(['student', 'company', 'faculty'] as DemoRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRoleSwitch(r)}
                    className={`rounded-xl py-2 text-xs font-medium capitalize border ${
                      role === r
                        ? 'bg-[#FCE4EF] border-[#F7D6E6] text-[#B83B7B]'
                        : 'bg-[#FAF8FA] border-[#EEE9EF] text-[#77717D]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    resetDemoData();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-[#77717D] flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo Data
                </button>
                <button
                  type="button"
                  onClick={handleExitDemo}
                  className="text-xs text-[#77717D] flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Exit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
