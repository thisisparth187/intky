import { Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';

export function FacultyProfilePage() {
  const { state, activeFaculty, setActiveFacultyId, updateFacultyProfile } = useDemo();

  const [name, setName] = useState(activeFaculty.name);
  const [department, setDepartment] = useState(activeFaculty.department);
  const [institution, setInstitution] = useState(activeFaculty.institution);
  const [linkedinUrl, setLinkedinUrl] = useState(activeFaculty.linkedinUrl ?? '');
  const [githubUrl, setGithubUrl] = useState(activeFaculty.githubUrl ?? '');
  const [resumeFileName, setResumeFileName] = useState(activeFaculty.resumeFileName ?? '');
  const [bio, setBio] = useState(activeFaculty.bio);

  useEffect(() => {
    setName(activeFaculty.name);
    setDepartment(activeFaculty.department);
    setInstitution(activeFaculty.institution);
    setLinkedinUrl(activeFaculty.linkedinUrl ?? '');
    setGithubUrl(activeFaculty.githubUrl ?? '');
    setResumeFileName(activeFaculty.resumeFileName ?? '');
    setBio(activeFaculty.bio);
  }, [activeFaculty]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateFacultyProfile(activeFaculty.id, {
      name,
      department,
      institution,
      linkedinUrl,
      githubUrl,
      resumeFileName,
      bio,
    });
  };

  return (
    <WorkspaceLayout role="faculty">
      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Faculty Profile</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              Academic Profile
            </h1>
          </div>

          <select
            aria-label="Switch demo faculty profile"
            value={activeFaculty.id}
            onChange={(e) => setActiveFacultyId(e.target.value)}
            className="rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs font-medium text-[#18151C]"
          >
            {state.faculty.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        <div className="card-surface rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="fac-name" className="block text-xs font-medium text-[#4C4752] mb-1">
              Full Name & Title
            </label>
            <input
              id="fac-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div>
            <label htmlFor="fac-dept" className="block text-xs font-medium text-[#4C4752] mb-1">
              Department
            </label>
            <input
              id="fac-dept"
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div>
            <label htmlFor="fac-inst" className="block text-xs font-medium text-[#4C4752] mb-1">
              Institution
            </label>
            <input
              id="fac-inst"
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fac-li" className="block text-xs font-medium text-[#4C4752] mb-1">
                LinkedIn URL
              </label>
              <input
                id="fac-li"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
            <div>
              <label htmlFor="fac-gh" className="block text-xs font-medium text-[#4C4752] mb-1">
                GitHub / Scholar URL
              </label>
              <input
                id="fac-gh"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="fac-cv-file" className="block text-xs font-medium text-[#4C4752] mb-1">
              Academic CV / Resume ({resumeFileName || 'None attached'})
            </label>
            <input
              id="fac-cv-file"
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
            <label htmlFor="fac-bio" className="block text-xs font-medium text-[#4C4752] mb-1">
              Academic Bio
            </label>
            <textarea
              id="fac-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-6 py-2.5 text-sm font-medium pill-shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Faculty Profile
            </button>
          </div>
        </div>
      </form>
    </WorkspaceLayout>
  );
}
