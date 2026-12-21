import { Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '../../components/common/Badge';
import { ProgressBar } from '../../components/common/ProgressBar';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';
import { CANONICAL_SKILLS } from '../../data/demoSkills';
import type { StudentSkill } from '../../types/domain';

export function StudentProfilePage() {
  const { state, activeStudent, setActiveStudentId, updateStudentProfile } = useDemo();

  const [name, setName] = useState(activeStudent.name);
  const [institution, setInstitution] = useState(activeStudent.institution);
  const [degree, setDegree] = useState(activeStudent.degree);
  const [year, setYear] = useState(activeStudent.year);
  const [bio, setBio] = useState(activeStudent.bio);
  const [portfolioUrl, setPortfolioUrl] = useState(activeStudent.portfolioUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(activeStudent.linkedinUrl ?? '');
  const [githubUrl, setGithubUrl] = useState(activeStudent.githubUrl ?? '');
  const [resumeFileName, setResumeFileName] = useState(activeStudent.resumeFileName ?? '');
  const [skills, setSkills] = useState<StudentSkill[]>(activeStudent.skills);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillProf, setNewSkillProf] = useState(75);

  useEffect(() => {
    setName(activeStudent.name);
    setInstitution(activeStudent.institution);
    setDegree(activeStudent.degree);
    setYear(activeStudent.year);
    setBio(activeStudent.bio);
    setPortfolioUrl(activeStudent.portfolioUrl);
    setLinkedinUrl(activeStudent.linkedinUrl ?? '');
    setGithubUrl(activeStudent.githubUrl ?? '');
    setResumeFileName(activeStudent.resumeFileName ?? '');
    setSkills(activeStudent.skills);
  }, [activeStudent]);

  const availableSkillsToAdd = CANONICAL_SKILLS.filter(
    (cs) => !skills.some((s) => s.skillName.toLowerCase() === cs.name.toLowerCase())
  );

  const handleAddSkill = () => {
    if (!newSkillName) return;
    setSkills((prev) => [
      ...prev,
      { skillName: newSkillName, proficiency: newSkillProf },
    ]);
    setNewSkillName('');
    setNewSkillProf(75);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(activeStudent.id, {
      name,
      institution,
      degree,
      year,
      bio,
      portfolioUrl,
      linkedinUrl,
      githubUrl,
      resumeFileName,
      skills,
    });
  };

  return (
    <WorkspaceLayout role="student">
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="pink">Student Skill Profile</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              My Skills & Profile
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Adjusting your proficiencies immediately recalculates project compatibility across the platform.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Switch active demo student profile"
              value={activeStudent.id}
              onChange={(e) => setActiveStudentId(e.target.value)}
              className="rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs font-medium text-[#18151C]"
            >
              {state.students.map((s) => (
                <option key={s.id} value={s.id}>
                  Profile: {s.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2.5 text-sm font-medium pill-shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Profile
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Basic Info */}
          <div className="lg:col-span-5 card-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#18151C]">
              Academic Details
            </h2>

            <div>
              <label htmlFor="stu-name" className="block text-xs font-medium text-[#4C4752] mb-1">
                Full Name
              </label>
              <input
                id="stu-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
              />
            </div>

            <div>
              <label htmlFor="stu-inst" className="block text-xs font-medium text-[#4C4752] mb-1">
                Institution
              </label>
              <input
                id="stu-inst"
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="stu-deg" className="block text-xs font-medium text-[#4C4752] mb-1">
                  Degree
                </label>
                <input
                  id="stu-deg"
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
                />
              </div>
              <div>
                <label htmlFor="stu-year" className="block text-xs font-medium text-[#4C4752] mb-1">
                  Academic Year
                </label>
                <input
                  id="stu-year"
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="stu-port" className="block text-xs font-medium text-[#4C4752] mb-1">
                Portfolio URL
              </label>
              <input
                id="stu-port"
                type="text"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="stu-li" className="block text-xs font-medium text-[#4C4752] mb-1">
                  LinkedIn URL
                </label>
                <input
                  id="stu-li"
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2 text-sm text-[#18151C]"
                />
              </div>
              <div>
                <label htmlFor="stu-gh" className="block text-xs font-medium text-[#4C4752] mb-1">
                  GitHub URL
                </label>
                <input
                  id="stu-gh"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2 text-sm text-[#18151C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="stu-resume-file" className="block text-xs font-medium text-[#4C4752] mb-1">
                Resume File ({resumeFileName || 'None attached'})
              </label>
              <input
                id="stu-resume-file"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setResumeFileName(f.name);
                }}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2 text-xs text-[#4C4752] file:mr-3 file:rounded-full file:border-0 file:bg-[#FCE4EF] file:px-3 file:py-1 file:text-xs file:font-medium file:text-[#B83B7B]"
              />
            </div>

            <div>
              <label htmlFor="stu-bio" className="block text-xs font-medium text-[#4C4752] mb-1">
                Summary Bio
              </label>
              <textarea
                id="stu-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2 text-sm text-[#18151C]"
              />
            </div>
          </div>

          {/* Skills & Proficiencies */}
          <div className="lg:col-span-7 card-surface rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#18151C]">
                Skill Proficiencies (0–100)
              </h2>
              <p className="text-xs text-[#77717D] mt-0.5">
                Used by the weighted compatibility and skill-gap engine.
              </p>
            </div>

            {/* Add new skill */}
            <div className="flex flex-col sm:flex-row gap-2.5 rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-3">
              <select
                aria-label="Choose skill to add"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="flex-1 rounded-lg border border-[#EEE9EF] bg-white px-3 py-2 text-xs text-[#18151C]"
              >
                <option value="">Select skill to add...</option>
                {availableSkillsToAdd.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#77717D] whitespace-nowrap">
                  Level: {newSkillProf}
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  aria-label="New skill proficiency"
                  value={newSkillProf}
                  onChange={(e) => setNewSkillProf(Number(e.target.value))}
                  className="w-24 accent-[#E96BA8]"
                />
              </div>
              <button
                type="button"
                onClick={handleAddSkill}
                disabled={!newSkillName}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#18151C] text-white px-3.5 py-2 text-xs font-medium disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>

            {/* Existing skills list */}
            <div className="space-y-3">
              {skills.map((sk) => (
                <div
                  key={sk.skillName}
                  className="rounded-xl border border-[#EEE9EF] bg-white p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#18151C]">
                      {sk.skillName}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#D94F96]">
                        {sk.proficiency}/100
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSkills((prev) =>
                            prev.filter((item) => item.skillName !== sk.skillName)
                          )
                        }
                        aria-label={`Remove ${sk.skillName}`}
                        className="text-[#77717D] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar value={sk.proficiency} heightClass="h-1.5" />
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      aria-label={`${sk.skillName} proficiency slider`}
                      value={sk.proficiency}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSkills((prev) =>
                          prev.map((item) =>
                            item.skillName === sk.skillName
                              ? { ...item, proficiency: val }
                              : item
                          )
                        );
                      }}
                      className="w-28 accent-[#E96BA8]"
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
