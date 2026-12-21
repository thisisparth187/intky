import { Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '../../components/common/Badge';
import { ProgressBar } from '../../components/common/ProgressBar';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';
import { CANONICAL_SKILLS } from '../../data/demoSkills';
import type { Faculty } from '../../types/domain';

export function FacultyExpertisePage() {
  const { activeFaculty, updateFacultyProfile } = useDemo();

  const [expertise, setExpertise] = useState(activeFaculty.expertise);
  const [availability, setAvailability] = useState<Faculty['availability']>(
    activeFaculty.availability
  );
  const [experienceYears, setExperienceYears] = useState(
    activeFaculty.experienceYears
  );
  const [interestsText, setInterestsText] = useState(() =>
    activeFaculty.researchInterests.join(', ')
  );
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    setExpertise(activeFaculty.expertise);
    setAvailability(activeFaculty.availability);
    setExperienceYears(activeFaculty.experienceYears);
    setInterestsText(activeFaculty.researchInterests.join(', '));
  }, [activeFaculty]);

  const handleAdd = () => {
    if (!newSkill) return;
    if (expertise.some((e) => e.skillName === newSkill)) return;
    setExpertise((prev) => [...prev, { skillName: newSkill, proficiency: 85 }]);
    setNewSkill('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateFacultyProfile(activeFaculty.id, {
      expertise,
      availability,
      experienceYears,
      researchInterests: interestsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };

  return (
    <WorkspaceLayout role="faculty">
      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Academic Specialization</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              My Expertise & Capacity
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Keep your domain skills and availability up to date to receive relevant project matches.
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2.5 text-sm font-medium pill-shadow self-start sm:self-auto cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Expertise
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 card-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#18151C]">
              Mentorship Preferences
            </h2>

            <div>
              <label htmlFor="fac-avail" className="block text-xs font-medium text-[#4C4752] mb-1">
                Current Availability
              </label>
              <select
                id="fac-avail"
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

            <div>
              <label htmlFor="fac-exp" className="block text-xs font-medium text-[#4C4752] mb-1">
                Years of Teaching / Research Experience
              </label>
              <input
                id="fac-exp"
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
              <label htmlFor="fac-int" className="block text-xs font-medium text-[#4C4752] mb-1">
                Research Interests (comma separated)
              </label>
              <textarea
                id="fac-int"
                rows={3}
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 card-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#18151C]">
              Domain Expertise Levels
            </h2>

            <div className="flex gap-2">
              <select
                aria-label="Add expertise skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2 text-xs text-[#18151C]"
              >
                <option value="">Add skill area...</option>
                {CANONICAL_SKILLS.filter(
                  (cs) => !expertise.some((e) => e.skillName === cs.name)
                ).map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAdd}
                disabled={!newSkill}
                className="inline-flex items-center gap-1 rounded-xl bg-[#18151C] text-white px-4 py-2 text-xs font-medium disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>

            <div className="space-y-3">
              {expertise.map((item) => (
                <div
                  key={item.skillName}
                  className="rounded-xl border border-[#EEE9EF] bg-white p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#18151C]">
                      {item.skillName}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#7E67C8]">
                        {item.proficiency}/100
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpertise((prev) =>
                            prev.filter((e) => e.skillName !== item.skillName)
                          )
                        }
                        aria-label={`Remove ${item.skillName}`}
                        className="text-[#77717D] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar value={item.proficiency} tone="lavender" heightClass="h-1.5" />
                    <input
                      type="range"
                      min={40}
                      max={100}
                      step={2}
                      aria-label={`${item.skillName} expertise slider`}
                      value={item.proficiency}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setExpertise((prev) =>
                          prev.map((ex) =>
                            ex.skillName === item.skillName
                              ? { ...ex, proficiency: val }
                              : ex
                          )
                        );
                      }}
                      className="w-28 accent-[#7E67C8]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>
    </WorkspaceLayout>
  );
}
