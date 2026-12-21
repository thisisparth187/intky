import { Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';

export function CompanyProfilePage() {
  const { state, activeCompany, setActiveCompanyId, updateCompanyProfile } = useDemo();

  const [name, setName] = useState(activeCompany.name);
  const [industry, setIndustry] = useState(activeCompany.industry);
  const [location, setLocation] = useState(activeCompany.location);
  const [website, setWebsite] = useState(activeCompany.website);
  const [linkedinUrl, setLinkedinUrl] = useState(activeCompany.linkedinUrl ?? '');
  const [githubUrl, setGithubUrl] = useState(activeCompany.githubUrl ?? '');
  const [briefFileName, setBriefFileName] = useState(activeCompany.briefFileName ?? '');
  const [description, setDescription] = useState(activeCompany.description);

  useEffect(() => {
    setName(activeCompany.name);
    setIndustry(activeCompany.industry);
    setLocation(activeCompany.location);
    setWebsite(activeCompany.website);
    setLinkedinUrl(activeCompany.linkedinUrl ?? '');
    setGithubUrl(activeCompany.githubUrl ?? '');
    setBriefFileName(activeCompany.briefFileName ?? '');
    setDescription(activeCompany.description);
  }, [activeCompany]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyProfile(activeCompany.id, {
      name,
      industry,
      location,
      website,
      linkedinUrl,
      githubUrl,
      briefFileName,
      description,
    });
  };

  return (
    <WorkspaceLayout role="company">
      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Organization Profile</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              Company Profile
            </h1>
          </div>

          <select
            aria-label="Switch demo company profile"
            value={activeCompany.id}
            onChange={(e) => setActiveCompanyId(e.target.value)}
            className="rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs font-medium text-[#18151C]"
          >
            {state.companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="card-surface rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="comp-name" className="block text-xs font-medium text-[#4C4752] mb-1">
              Company Name
            </label>
            <input
              id="comp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comp-ind" className="block text-xs font-medium text-[#4C4752] mb-1">
                Industry
              </label>
              <input
                id="comp-ind"
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
            <div>
              <label htmlFor="comp-loc" className="block text-xs font-medium text-[#4C4752] mb-1">
                Location
              </label>
              <input
                id="comp-loc"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="comp-web" className="block text-xs font-medium text-[#4C4752] mb-1">
              Website (Demo)
            </label>
            <input
              id="comp-web"
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comp-li" className="block text-xs font-medium text-[#4C4752] mb-1">
                Company LinkedIn URL
              </label>
              <input
                id="comp-li"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/company/..."
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
            <div>
              <label htmlFor="comp-gh" className="block text-xs font-medium text-[#4C4752] mb-1">
                GitHub Organization URL
              </label>
              <input
                id="comp-gh"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="comp-brief-file" className="block text-xs font-medium text-[#4C4752] mb-1">
              Company Brief / Deck ({briefFileName || 'None attached'})
            </label>
            <input
              id="comp-brief-file"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setBriefFileName(f.name);
              }}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2 text-xs text-[#4C4752] file:mr-3 file:rounded-full file:border-0 file:bg-[#EEE8FB] file:px-3 file:py-1 file:text-xs file:font-medium file:text-[#5A45A2]"
            />
          </div>

          <div>
            <label htmlFor="comp-desc" className="block text-xs font-medium text-[#4C4752] mb-1">
              Organization Overview
            </label>
            <textarea
              id="comp-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-6 py-2.5 text-sm font-medium pill-shadow cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Company Profile
            </button>
          </div>
        </div>
      </form>
    </WorkspaceLayout>
  );
}
