import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Search,
  ShieldCheck,
  UploadCloud,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { useDemo } from '../../context/DemoContext';
import { CANONICAL_SKILLS } from '../../data/demoSkills';
import { apiEnabled, apiRegister } from '../../services/api';
import type { DemoRole, Faculty } from '../../types/domain';

const ROLE_TABS: {
  role: DemoRole;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    role: 'student',
    label: 'As Student',
    subtitle: 'Build your skill profile, upload resume & match with projects',
    icon: User,
  },
  {
    role: 'company',
    label: 'As Company',
    subtitle: 'Set up your organization profile & publish industry challenges',
    icon: Building2,
  },
  {
    role: 'faculty',
    label: 'As Faculty',
    subtitle: 'Showcase academic expertise & mentor student project cohorts',
    icon: GraduationCap,
  },
];

export function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    activeStudent,
    activeCompany,
    activeFaculty,
    setRole,
    registerSimulatedUser,
    pushToast,
  } = useDemo();

  const paramRole = searchParams.get('role') as DemoRole | null;
  const searchQuery = searchParams.get('q') ?? '';
  const requireLogin = searchParams.get('requireLogin') === '1';
  const hasPendingSearch = requireLogin || Boolean(searchQuery.trim());

  const [showDisclaimer, setShowDisclaimer] = useState(requireLogin);
  const [selectedRole, setSelectedRole] = useState<DemoRole>(
    paramRole === 'company' || paramRole === 'faculty' || paramRole === 'student'
      ? paramRole
      : 'student'
  );

  useEffect(() => {
    if (paramRole === 'student' || paramRole === 'company' || paramRole === 'faculty') {
      setSelectedRole(paramRole);
    }
  }, [paramRole]);

  useEffect(() => {
    if (!hasPendingSearch || !showDisclaimer) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowDisclaimer(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [hasPendingSearch, showDisclaimer]);

  // Common basic info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');

  // Social & document upload
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [portfolioOrWebsite, setPortfolioOrWebsite] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    sizeKb: number;
  } | null>(null);

  // Student-only fields
  const [institution, setInstitution] = useState('');
  const [degree, setDegree] = useState('B.Tech Computer Science & Engineering');
  const [year, setYear] = useState('3rd Year');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Python',
    'Machine Learning',
    'SQL',
    'Data Analysis',
  ]);

  // Company-only fields
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('AI & Industrial Software');

  // Faculty-only fields
  const [department, setDepartment] = useState('Department of Computer Engineering');
  const [experienceYears, setExperienceYears] = useState(10);
  const [availability, setAvailability] = useState<Faculty['availability']>(
    'Available (2 teams)'
  );
  const [researchInterests, setResearchInterests] = useState(
    'Applied Machine Learning, Computer Vision'
  );

  const selectedSkillSet = useMemo(() => new Set(selectedSkills), [selectedSkills]);

  const handleRoleSwitch = (nextRole: DemoRole) => {
    setSelectedRole(nextRole);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('role', nextRole);
    setSearchParams(nextParams);
  };

  const getPostLoginDestination = () => {
    const trimmed = searchQuery.trim();
    if (trimmed || requireLogin) {
      return `/${selectedRole}/projects${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ''}`;
    }
    return `/${selectedRole}/dashboard`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    });
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleQuickDemoFill = () => {
    setRole(selectedRole);
    const trimmed = searchQuery.trim();
    pushToast(
      `Entered ${selectedRole} workspace`,
      trimmed || requireLogin
        ? 'Loaded demo profile and redirected to matching projects.'
        : 'Loaded pre-configured synthetic demo profile.'
    );
    navigate(getPostLoginDestination());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (apiEnabled && email.trim() && password.length >= 6) {
      try {
        await apiRegister({
          name: name.trim() || 'Project Bridge User',
          email: email.trim(),
          password,
          role: selectedRole,
          organisation: selectedRole === 'company' ? companyName.trim() : institution.trim(),
        });
        pushToast('Account created & signed in', 'Your login is saved on the Project Bridge server.');
      } catch {
        pushToast('Server unreachable', 'Continuing in demo mode with local data.', 'warning');
      }
    }

    registerSimulatedUser({
      role: selectedRole,
      name:
        name.trim() ||
        (selectedRole === 'student'
          ? activeStudent.name
          : selectedRole === 'company'
            ? 'Partner Lead'
            : activeFaculty.name),
      email:
        email.trim() ||
        (selectedRole === 'student'
          ? activeStudent.email
          : selectedRole === 'faculty'
            ? activeFaculty.email
            : 'contact@partner.example'),
      organization:
        selectedRole === 'company'
          ? companyName.trim() || activeCompany.name
          : institution.trim() || 'Pune Institute of Engineering & Technology',
      phone,
      location,
      bio,
      linkedinUrl,
      githubUrl,
      portfolioUrl: portfolioOrWebsite,
      website: portfolioOrWebsite,
      resumeFileName: uploadedFile?.name,
      degree,
      year,
      skills: selectedSkills,
      industry,
      department,
      experienceYears,
      availability,
      researchInterests: researchInterests
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });

    const trimmed = searchQuery.trim();
    pushToast(
      'Profile saved & signed in',
      trimmed || requireLogin
        ? `Redirecting to your ${selectedRole} search results.`
        : `Welcome to your ${selectedRole} workspace!`
    );
    navigate(getPostLoginDestination());
  };

  const activeTabMeta =
    ROLE_TABS.find((t) => t.role === selectedRole) ?? ROLE_TABS[0];

  return (
    <div className="min-h-screen bg-hero-pastel flex flex-col">
      <PublicNavbar />

      {hasPendingSearch && showDisclaimer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18151C]/50 backdrop-blur-xs px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-disclaimer-title"
          onClick={() => setShowDisclaimer(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white border border-[#F7D6E6] p-6 sm:p-7 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowDisclaimer(false)}
              aria-label="Close disclaimer"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#77717D] hover:bg-[#FAF8FA] hover:text-[#18151C] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE4EF] text-[#B83B7B]">
              <ShieldCheck className="w-5 h-5" />
            </div>

            <div className="space-y-2">
              <h2
                id="login-disclaimer-title"
                className="font-display text-xl font-bold text-[#18151C]"
              >
                Login Required to Search
              </h2>
              <p className="text-sm text-[#5B5561] leading-relaxed">
                Please select your role (Student, Company, or Faculty) and sign in first. Once logged in, you will be redirected directly to your search results.
              </p>
            </div>

            {searchQuery.trim() && (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF9FC] border border-[#F7D6E6] px-3.5 py-1.5 text-xs font-medium text-[#B83B7B]">
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Pending search: &ldquo;{searchQuery.trim()}&rdquo;</span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowDisclaimer(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2.5 text-sm font-semibold pill-shadow transition-colors cursor-pointer"
              >
                Select Role &amp; Sign In
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="space-y-6">
          {/* Header + Role Switcher */}
          <div className="text-center space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
              Create Profile & Login
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18151C]">
              Set Up Your{' '}
              <span className="text-[#D94F96] capitalize">{selectedRole}</span> Profile
            </h1>
            <p className="text-sm text-[#77717D] max-w-xl mx-auto">
              {activeTabMeta.subtitle}
            </p>
          </div>

          {hasPendingSearch && (
            <div className="max-w-xl mx-auto rounded-2xl border border-[#F7D6E6] bg-[#FDF9FC] px-4 py-3 flex items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FCE4EF] text-[#B83B7B]">
                  <Search className="w-4 h-4" />
                </span>
                <div className="text-xs text-[#5B5561] leading-relaxed">
                  <span className="font-semibold text-[#18151C]">
                    Login required to search:
                  </span>{' '}
                  {searchQuery.trim() ? (
                    <>
                      After signing in as{' '}
                      <span className="font-semibold capitalize text-[#B83B7B]">
                        {selectedRole}
                      </span>
                      , you will be redirected to projects matching{' '}
                      <span className="inline-flex items-center rounded-full bg-white border border-[#F7D6E6] px-2 py-0.5 font-semibold text-[#18151C]">
                        &ldquo;{searchQuery.trim()}&rdquo;
                      </span>
                      .
                    </>
                  ) : (
                    <>
                      Select your role and sign in to be redirected directly to{' '}
                      <span className="font-semibold text-[#B83B7B]">
                        /{selectedRole}/projects
                      </span>
                      .
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Role Tabs */}
          <div className="grid grid-cols-3 gap-2.5 max-w-xl mx-auto">
            {ROLE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = selectedRole === tab.role;
              return (
                <button
                  key={tab.role}
                  type="button"
                  onClick={() => handleRoleSwitch(tab.role)}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#18151C] border-[#18151C] text-white shadow-md'
                      : 'bg-white border-[#EEE9EF] text-[#5B5561] hover:bg-[#FAF8FA]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Demo Bypass Banner */}
          <div className="card-surface rounded-2xl px-5 py-3.5 bg-[#FDF9FC] border-[#F7D6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#5B5561]">
              Want to inspect the workspace immediately without filling the form?
            </p>
            <button
              type="button"
              onClick={handleQuickDemoFill}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#FCE4EF] border border-[#F7D6E6] px-4 py-1.5 text-xs font-semibold text-[#B83B7B] transition-colors shrink-0 cursor-pointer"
            >
              Continue with Pre-filled Demo {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Dynamic Form Card */}
          <form
            onSubmit={handleSubmit}
            className="card-surface rounded-3xl p-6 sm:p-8 bg-white space-y-6"
          >
            {/* Section 1: Basic Info */}
            <div className="space-y-4">
              <h2 className="font-display text-base font-semibold text-[#18151C] border-b border-[#EEE9EF] pb-2">
                1. Basic Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="profile-name"
                    className="block text-xs font-medium text-[#4C4752] mb-1"
                  >
                    {selectedRole === 'company' ? 'Contact Person Name *' : 'Full Name *'}
                  </label>
                  <input
                    id="profile-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      selectedRole === 'student'
                        ? 'e.g. Alex Sharma'
                        : selectedRole === 'company'
                          ? 'e.g. Sanjay Kulkarni'
                          : 'e.g. Dr. Kavita Desai'
                    }
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-email"
                    className="block text-xs font-medium text-[#4C4752] mb-1"
                  >
                    {selectedRole === 'company' ? 'Work Email *' : 'Email Address *'}
                  </label>
                  <input
                    id="profile-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      selectedRole === 'company'
                        ? 'lead@company.example'
                        : 'name@institution.edu.example'
                    }
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-password"
                    className="block text-xs font-medium text-[#4C4752] mb-1"
                  >
                    Password {apiEnabled ? '*' : '(demo mode: optional)'}
                  </label>
                  <input
                    id="profile-password"
                    name="password"
                    type="password"
                    required={apiEnabled}
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-xs font-medium text-[#4C4752] mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="profile-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98000 00000"
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-location"
                    className="block text-xs font-medium text-[#4C4752] mb-1"
                  >
                    City & State
                  </label>
                  <input
                    id="profile-location"
                    name="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Pune, Maharashtra"
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Role-Specific Details */}
            <div className="space-y-4">
              <h2 className="font-display text-base font-semibold text-[#18151C] border-b border-[#EEE9EF] pb-2">
                2.{' '}
                {selectedRole === 'student'
                  ? 'Academic & Skill Profile'
                  : selectedRole === 'company'
                    ? 'Organization Details'
                    : 'Academic & Mentorship Details'}
              </h2>

              {selectedRole === 'student' && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-1">
                      <label
                        htmlFor="stu-institution"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Institution *
                      </label>
                      <input
                        id="stu-institution"
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g. Pune Institute of Engineering"
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="stu-degree"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Degree & Branch
                      </label>
                      <input
                        id="stu-degree"
                        type="text"
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="stu-year"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Academic Year
                      </label>
                      <select
                        id="stu-year"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C]"
                      >
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="Final Year">Final Year</option>
                        <option value="Postgraduate">Postgraduate</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#4C4752] mb-2">
                      Select Core Skills (editable with proficiencies inside your workspace)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {CANONICAL_SKILLS.slice(0, 14).map((sk) => {
                        const active = selectedSkillSet.has(sk.name);
                        return (
                          <button
                            key={sk.id}
                            type="button"
                            onClick={() => toggleSkill(sk.name)}
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FCE4EF] border-[#F7D6E6] text-[#B83B7B]'
                                : 'bg-[#FAF8FA] border-[#EEE9EF] text-[#5B5561] hover:bg-white'
                            }`}
                          >
                            {active && <CheckCircle2 className="w-3 h-3" />}
                            {sk.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {selectedRole === 'company' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="comp-org-name"
                      className="block text-xs font-medium text-[#4C4752] mb-1"
                    >
                      Company / Organization Name *
                    </label>
                    <input
                      id="comp-org-name"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. AgroPulse Technologies"
                      className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="comp-sector"
                      className="block text-xs font-medium text-[#4C4752] mb-1"
                    >
                      Industry Sector *
                    </label>
                    <input
                      id="comp-sector"
                      type="text"
                      required
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. AgriTech & Precision Sensing"
                      className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {selectedRole === 'faculty' && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fac-inst-input"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Engineering Institution *
                      </label>
                      <input
                        id="fac-inst-input"
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g. Pune Institute of Engineering & Technology"
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="fac-dept-input"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Department *
                      </label>
                      <input
                        id="fac-dept-input"
                        type="text"
                        required
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="fac-exp-input"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Years of Experience
                      </label>
                      <input
                        id="fac-exp-input"
                        type="number"
                        min={1}
                        max={45}
                        value={experienceYears}
                        onChange={(e) => {
                          const parsed = parseInt(e.target.value, 10);
                          if (Number.isFinite(parsed)) {
                            setExperienceYears(Math.max(1, Math.min(45, parsed)));
                          }
                        }}
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="fac-avail-input"
                        className="block text-xs font-medium text-[#4C4752] mb-1"
                      >
                        Mentorship Capacity
                      </label>
                      <select
                        id="fac-avail-input"
                        value={availability}
                        onChange={(e) =>
                          setAvailability(e.target.value as Faculty['availability'])
                        }
                        className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C]"
                      >
                        <option value="Available (2 teams)">Available (2 teams)</option>
                        <option value="Limited (1 slot)">Limited (1 slot)</option>
                        <option value="At Capacity">At Capacity</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="fac-research-input"
                      className="block text-xs font-medium text-[#4C4752] mb-1"
                    >
                      Research Interests (comma separated)
                    </label>
                    <input
                      id="fac-research-input"
                      type="text"
                      value={researchInterests}
                      onChange={(e) => setResearchInterests(e.target.value)}
                      className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="profile-bio"
                  className="block text-xs font-medium text-[#4C4752] mb-1"
                >
                  {selectedRole === 'company'
                    ? 'Company Overview / Challenge Focus'
                    : 'Short Bio'}
                </label>
                <textarea
                  id="profile-bio"
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={
                    selectedRole === 'student'
                      ? 'Summarize your projects, coursework, and target domains...'
                      : selectedRole === 'company'
                        ? 'Briefly describe your engineering focus and student collaboration goals...'
                        : 'Summarize your academic focus and mentorship interests...'
                  }
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                />
              </div>
            </div>

            {/* Section 3: LinkedIn, GitHub & Resume/Document Upload */}
            <div className="space-y-4">
              <h2 className="font-display text-base font-semibold text-[#18151C] border-b border-[#EEE9EF] pb-2">
                3. Profiles, Links &{' '}
                {selectedRole === 'company'
                  ? 'Problem Brief Upload'
                  : selectedRole === 'faculty'
                    ? 'Academic CV Upload'
                    : 'Resume Upload'}
              </h2>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="profile-linkedin"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4C4752] mb-1"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#D94F96]" />
                    {selectedRole === 'company' ? 'Company LinkedIn URL' : 'LinkedIn URL'}
                  </label>
                  <input
                    id="profile-linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-github"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4C4752] mb-1"
                  >
                    <Github className="w-3.5 h-3.5 text-[#18151C]" />
                    {selectedRole === 'company'
                      ? 'GitHub Org URL'
                      : selectedRole === 'faculty'
                        ? 'GitHub / Scholar URL'
                        : 'GitHub URL'}
                  </label>
                  <input
                    id="profile-github"
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-web"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4C4752] mb-1"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#7E67C8]" />
                    {selectedRole === 'company' ? 'Company Website' : 'Portfolio / Lab URL'}
                  </label>
                  <input
                    id="profile-web"
                    type="text"
                    value={portfolioOrWebsite}
                    onChange={(e) => setPortfolioOrWebsite(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label
                  htmlFor="profile-resume-upload"
                  className="block text-xs font-medium text-[#4C4752] mb-1.5"
                >
                  {selectedRole === 'company'
                    ? 'Upload Problem Brief / Company Deck (PDF, DOC, DOCX)'
                    : selectedRole === 'faculty'
                      ? 'Upload Academic CV / Resume (PDF, DOC, DOCX)'
                      : 'Upload Resume (PDF, DOC, DOCX)'}
                </label>

                {uploadedFile ? (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#F7D6E6] bg-[#FDF9FC] px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCE4EF] text-[#B83B7B]">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#18151C] truncate">
                          {uploadedFile.name}
                        </p>
                        <p className="text-xs text-[#77717D]">
                          {uploadedFile.sizeKb} KB · Attached locally for prototype profile
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUploadedFile(null)}
                      aria-label="Remove uploaded file"
                      className="rounded-full p-1.5 text-[#77717D] hover:bg-white hover:text-[#B91C1C] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="profile-resume-upload"
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#E3DCE5] hover:border-[#E96BA8] bg-[#FAF8FA] hover:bg-[#FDF9FC] px-6 py-6 text-center transition-colors cursor-pointer"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEE9EF] text-[#D94F96] shadow-xs">
                      <UploadCloud className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#18151C]">
                        Click to upload{' '}
                        {selectedRole === 'company'
                          ? 'company brief or PDF'
                          : selectedRole === 'faculty'
                            ? 'academic CV'
                            : 'your resume'}
                      </p>
                      <p className="text-xs text-[#77717D] mt-0.5">
                        PDF, DOC, or DOCX · Stored in local browser demo state
                      </p>
                    </div>
                    <input
                      id="profile-resume-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#EEE9EF]">
              <p className="text-xs text-[#77717D]">
                Prototype mode: saved locally in browser storage with instant workspace access.
              </p>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-7 py-3 text-sm font-semibold pill-shadow transition-colors cursor-pointer"
              >
                Create Profile & Enter{' '}
                {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Workspace
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
