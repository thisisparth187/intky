import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { useDemo } from '../../context/DemoContext';
import { CANONICAL_SKILLS } from '../../data/demoSkills';
import type { DemoRole } from '../../types/domain';

export function OnboardingPage() {
  const {
    state,
    activeStudent,
    activeCompany,
    activeFaculty,
    setRole,
    updateStudentProfile,
    updateCompanyProfile,
    updateFacultyProfile,
    pushToast,
  } = useDemo();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const initialRole =
    (params.get('role') as DemoRole | null) ?? state.currentRole ?? 'student';
  const [role, setLocalRole] = useState<DemoRole>(initialRole);

  // Student onboarding quick skills
  const [selectedSkills, setSelectedSkills] = useState<string[]>(() =>
    activeStudent.skills.map((s) => s.skillName)
  );
  const selectedSkillSet = useMemo(() => new Set(selectedSkills), [selectedSkills]);
  // Company quick focus
  const [industry, setIndustry] = useState(activeCompany.industry);
  // Faculty quick availability
  const [availability, setAvailability] = useState(activeFaculty.availability);

  const toggleSkill = (name: string) => {
    setSelectedSkills((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const handleComplete = () => {
    setRole(role);
    if (role === 'student') {
      const existingMap = new Map(
        activeStudent.skills.map((s) => [s.skillName, s])
      );
      const nextSkills = selectedSkills.map(
        (name) => existingMap.get(name) ?? { skillName: name, proficiency: 70 }
      );
      updateStudentProfile(activeStudent.id, { skills: nextSkills });
    } else if (role === 'company') {
      updateCompanyProfile(activeCompany.id, { industry });
    } else {
      updateFacultyProfile(activeFaculty.id, { availability });
    }
    pushToast('Onboarding complete', `Welcome to your ${role} workspace.`);
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-hero-pastel flex flex-col">
      <PublicNavbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl card-surface rounded-2xl p-6 sm:p-8 bg-white space-y-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
              Quick Workspace Setup
            </p>
            <div className="flex gap-1.5">
              {(['student', 'company', 'faculty'] as DemoRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setLocalRole(r)}
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize cursor-pointer ${
                    role === r
                      ? 'bg-[#18151C] text-white'
                      : 'bg-[#FAF8FA] text-[#77717D] border border-[#EEE9EF]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {role === 'student' && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#18151C]">
                  Confirm Your Core Skills, {activeStudent.name.split(' ')[0]}
                </h1>
                <p className="text-sm text-[#77717D] mt-1">
                  Select skills you want included in your compatibility and team-formation
                  calculations. You can adjust exact 0–100 proficiencies inside your profile.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {CANONICAL_SKILLS.slice(0, 16).map((sk) => {
                  const active = selectedSkillSet.has(sk.name);
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={() => toggleSkill(sk.name)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FCE4EF] border-[#F7D6E6] text-[#B83B7B]'
                          : 'bg-[#FAF8FA] border-[#EEE9EF] text-[#5B5561] hover:bg-white'
                      }`}
                    >
                      {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {sk.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {role === 'company' && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#18151C]">
                  Configure Organization Context
                </h1>
                <p className="text-sm text-[#77717D] mt-1">
                  Confirm your industry focus before publishing challenges or reviewing applicants.
                </p>
              </div>
              <div>
                <label
                  htmlFor="onboard-industry"
                  className="block text-xs font-medium text-[#4C4752] mb-1"
                >
                  Primary Industry Sector
                </label>
                <input
                  id="onboard-industry"
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                />
              </div>
            </div>
          )}

          {role === 'faculty' && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#18151C]">
                  Set Mentorship Availability
                </h1>
                <p className="text-sm text-[#77717D] mt-1">
                  Let partner companies and student cohorts know your mentorship capacity.
                </p>
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {(
                  ['Available (2 teams)', 'Limited (1 slot)', 'At Capacity'] as const
                ).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAvailability(opt)}
                    className={`rounded-xl border p-3 text-xs font-medium cursor-pointer ${
                      availability === opt
                        ? 'bg-[#FCE4EF] border-[#F7D6E6] text-[#B83B7B]'
                        : 'bg-[#FAF8FA] border-[#EEE9EF] text-[#5B5561]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EEE9EF]">
            <button
              type="button"
              onClick={handleComplete}
              className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-6 py-2.5 text-sm font-medium pill-shadow cursor-pointer"
            >
              Enter {role.charAt(0).toUpperCase() + role.slice(1)} Workspace
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
