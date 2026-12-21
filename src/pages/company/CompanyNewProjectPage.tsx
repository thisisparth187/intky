import { ArrowLeft, CheckCircle2, ListFilter, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { useDemo } from '../../context/DemoContext';
import { CANONICAL_SKILLS } from '../../data/demoSkills';
import type { ProjectDomain, ProjectSkillRequirement } from '../../types/domain';
import { extractSkillsFromDescription } from '../../utils/skillExtraction';

const DOMAINS: ProjectDomain[] = [
  'AI & Computer Vision',
  'Energy & IoT',
  'Industrial Automation',
  'Data & Retail Analytics',
  'Supply Chain & Optimization',
  'EdTech & Accessibility',
];

export function CompanyNewProjectPage() {
  const { activeCompany, createProject } = useDemo();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Section 1: Basic Details
  const [title, setTitle] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [domain, setDomain] = useState<ProjectDomain>('AI & Computer Vision');
  const [durationWeeks, setDurationWeeks] = useState(10);
  const [teamSizeMin, setTeamSizeMin] = useState(3);
  const [teamSizeMax, setTeamSizeMax] = useState(4);

  // Section 2: Skills Required
  const [skills, setSkills] = useState<ProjectSkillRequirement[]>([
    { skillName: 'Python', requiredProficiency: 80, weight: 40, criticality: 'Must-have' },
    { skillName: 'SQL', requiredProficiency: 70, weight: 30, criticality: 'Must-have' },
    { skillName: 'Data Analysis', requiredProficiency: 75, weight: 30, criticality: 'Nice-to-have' },
  ]);
  const [extractedNote, setExtractedNote] = useState<string | null>(null);
  const [addSkillName, setAddSkillName] = useState('');

  // Section 3: Outcomes
  const [outcomesText, setOutcomesText] = useState(
    'Reproducible dataset pipeline\nBenchmarked prototype model or system\nFinal presentation & evaluation report'
  );
  const [projectType, setProjectType] = useState<
    'Capstone Project' | 'Industry Internship' | 'Applied Research'
  >('Capstone Project');
  const [preferredLevel, setPreferredLevel] = useState<
    '3rd Year+' | 'Final Year' | 'Open to All Engineering Years'
  >('3rd Year+');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const totalWeight = useMemo(
    () => skills.reduce((sum, s) => sum + s.weight, 0),
    [skills]
  );

  const handleExtractSkills = () => {
    const sourceText = `${title} ${problemStatement}`;
    const suggestions = extractSkillsFromDescription(sourceText);
    if (suggestions.length === 0) {
      setExtractedNote(
        'Demo keyword rule engine found no recognized terms yet. Mention keywords like Python, Machine Learning, Computer Vision, SQL, IoT, or React in your description.'
      );
      return;
    }
    setSkills(
      suggestions.map(({ matchedKeywords: _mk, ...req }) => req)
    );
    setExtractedNote(
      `Demo rule-based keyword match extracted ${suggestions.length} skills from your text (${suggestions
        .map((s) => `${s.skillName} [${s.matchedKeywords[0]}]`)
        .join(', ')}). Review and edit freely before publishing.`
    );
  };

  const handleAddSkill = () => {
    if (!addSkillName) return;
    if (skills.some((s) => s.skillName === addSkillName)) return;
    setSkills((prev) => [
      ...prev,
      {
        skillName: addSkillName,
        requiredProficiency: 75,
        weight: 15,
        criticality: 'Nice-to-have',
      },
    ]);
    setAddSkillName('');
  };

  const handleNextFromStep1 = () => {
    if (title.trim().length < 5 || problemStatement.trim().length < 20) {
      setErrorMsg('Please enter a project title (5+ chars) and a problem description (20+ chars).');
      return;
    }
    setErrorMsg(null);
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (skills.length === 0) {
      setErrorMsg('Please include at least one required skill.');
      return;
    }
    setErrorMsg(null);
    setStep(3);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !problemStatement.trim() || skills.length === 0) {
      setErrorMsg('Please complete all required project fields.');
      return;
    }

    const expectedOutcomes = outcomesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const created = createProject({
      title: title.trim(),
      summary:
        problemStatement.trim().slice(0, 145) +
        (problemStatement.trim().length > 145 ? '...' : ''),
      problemStatement: problemStatement.trim(),
      domain,
      durationWeeks,
      durationLabel: `${durationWeeks} Weeks`,
      teamSizeMin,
      teamSizeMax: Math.max(teamSizeMin, teamSizeMax),
      projectType,
      preferredLevel,
      expectedOutcomes:
        expectedOutcomes.length > 0
          ? expectedOutcomes
          : ['Working prototype & evaluation summary'],
      requiredSkills: skills,
      baseTechnicalComplexity: Math.round(
        skills.reduce((acc, s) => acc + s.requiredProficiency, 0) / skills.length
      ),
    });

    navigate(`/company/projects/${created.id}`);
  };

  return (
    <WorkspaceLayout role="company">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          to="/company/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#77717D] hover:text-[#18151C]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Projects
        </Link>

        <div>
          <Badge tone="pink">Challenge Ingestion · {activeCompany.name}</Badge>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
            Post an Industry Problem
          </h1>
          <p className="text-sm text-[#77717D] mt-1">
            Publish a challenge into the local dataset with automatic difficulty scoring and student skill matching.
          </p>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { num: 1, label: '1. Basic Details' },
            { num: 2, label: '2. Skills Required' },
            { num: 3, label: '3. Outcomes & Publish' },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num as 1 | 2 | 3)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold text-left transition-colors cursor-pointer ${
                step === item.num
                  ? 'bg-[#FCE4EF] border-[#F7D6E6] text-[#B83B7B]'
                  : step > item.num
                    ? 'bg-white border-[#D1FAE5] text-[#047857]'
                    : 'bg-white border-[#EEE9EF] text-[#77717D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-xs text-[#B91C1C]">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handlePublish} className="card-surface rounded-2xl p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="proj-title" className="block text-xs font-medium text-[#4C4752] mb-1">
                  Project Title *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Real-Time Solar Microgrid Fault Classifier"
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="proj-desc" className="block text-xs font-medium text-[#4C4752] mb-1">
                  Problem Description *
                </label>
                <textarea
                  id="proj-desc"
                  rows={4}
                  required
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="Describe the engineering challenge, data available (e.g. Python, Machine Learning, SQL, Computer Vision), and constraints..."
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="proj-domain" className="block text-xs font-medium text-[#4C4752] mb-1">
                    Domain
                  </label>
                  <select
                    id="proj-domain"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value as ProjectDomain)}
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C]"
                  >
                    {DOMAINS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="proj-duration" className="block text-xs font-medium text-[#4C4752] mb-1">
                    Duration (Weeks)
                  </label>
                  <input
                    id="proj-duration"
                    type="number"
                    min={4}
                    max={24}
                    value={durationWeeks}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) setDurationWeeks(Math.max(4, Math.min(24, val)));
                    }}
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="team-min" className="block text-xs font-medium text-[#4C4752] mb-1">
                    Min Team Size
                  </label>
                  <input
                    id="team-min"
                    type="number"
                    min={2}
                    max={5}
                    value={teamSizeMin}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) setTeamSizeMin(Math.max(2, Math.min(5, val)));
                    }}
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                  />
                </div>
                <div>
                  <label htmlFor="team-max" className="block text-xs font-medium text-[#4C4752] mb-1">
                    Max Team Size
                  </label>
                  <input
                    id="team-max"
                    type="number"
                    min={2}
                    max={6}
                    value={teamSizeMax}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) setTeamSizeMax(Math.max(2, Math.min(6, val)));
                    }}
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNextFromStep1}
                  className="rounded-full bg-[#18151C] text-white px-6 py-2.5 text-sm font-medium cursor-pointer"
                >
                  Next: Skills Required
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              {/* Demo Rule-Based Skill Extractor */}
              <div className="rounded-2xl border border-[#E0D6F8] bg-[#FAF8FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <ListFilter className="w-4 h-4 text-[#7E67C8]" />
                    <span className="text-xs font-semibold text-[#18151C]">
                      Demo Rule-Based Skill Extraction
                    </span>
                    <Badge tone="lavender">Keyword Dictionary</Badge>
                  </div>
                  <p className="text-xs text-[#77717D] mt-1">
                    Scans your problem description using a local keyword dictionary (no external AI) and populates editable skill suggestions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExtractSkills}
                  className="rounded-full bg-[#EEE8FB] hover:bg-[#E0D6F8] text-[#5A45A2] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Identify Skills from Description
                </button>
              </div>

              {extractedNote && (
                <p className="rounded-xl bg-[#FDF9FC] border border-[#F7D6E6] px-3.5 py-2.5 text-xs text-[#5B5561]">
                  {extractedNote}
                </p>
              )}

              {/* Add Skill Row */}
              <div className="flex gap-2">
                <select
                  aria-label="Select skill to add"
                  value={addSkillName}
                  onChange={(e) => setAddSkillName(e.target.value)}
                  className="flex-1 rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2 text-xs text-[#18151C]"
                >
                  <option value="">Add skill requirement...</option>
                  {CANONICAL_SKILLS.filter(
                    (cs) => !skills.some((s) => s.skillName === cs.name)
                  ).map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddSkill}
                  disabled={!addSkillName}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#18151C] text-white px-4 py-2 text-xs font-medium disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>

              {/* Editable Skills Table */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#77717D]">
                  <span>Configured Skills ({skills.length})</span>
                  <span>Total Weight: {totalWeight}%</span>
                </div>

                {skills.map((req, idx) => (
                  <div
                    key={req.skillName}
                    className="rounded-xl border border-[#EEE9EF] bg-white p-3 grid sm:grid-cols-12 gap-2.5 items-center"
                  >
                    <span className="sm:col-span-4 text-sm font-medium text-[#18151C]">
                      {req.skillName}
                    </span>

                    <div className="sm:col-span-3">
                      <label
                        htmlFor={`skill-prof-${idx}`}
                        className="block text-[10px] text-[#77717D]"
                      >
                        Min Prof ({req.requiredProficiency})
                      </label>
                      <input
                        id={`skill-prof-${idx}`}
                        type="range"
                        min={40}
                        max={95}
                        step={5}
                        value={req.requiredProficiency}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isFinite(val)) return;
                          setSkills((prev) =>
                            prev.map((s, i) =>
                              i === idx ? { ...s, requiredProficiency: val } : s
                            )
                          );
                        }}
                        className="w-full accent-[#E96BA8]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor={`skill-weight-${idx}`}
                        className="block text-[10px] text-[#77717D]"
                      >
                        Weight %
                      </label>
                      <input
                        id={`skill-weight-${idx}`}
                        type="number"
                        min={5}
                        max={60}
                        value={req.weight}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isFinite(val)) return;
                          setSkills((prev) =>
                            prev.map((s, i) =>
                              i === idx
                                ? { ...s, weight: Math.max(5, Math.min(60, val)) }
                                : s
                            )
                          );
                        }}
                        className="w-full rounded-lg border border-[#EEE9EF] px-2 py-1 text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <select
                        aria-label={`Criticality for ${req.skillName}`}
                        value={req.criticality}
                        onChange={(e) => {
                          const val = e.target.value as 'Must-have' | 'Nice-to-have';
                          setSkills((prev) =>
                            prev.map((s, i) =>
                              i === idx ? { ...s, criticality: val } : s
                            )
                          );
                        }}
                        className="w-full rounded-lg border border-[#EEE9EF] px-2 py-1 text-xs"
                      >
                        <option value="Must-have">Must-have</option>
                        <option value="Nice-to-have">Nice-to-have</option>
                      </select>
                    </div>

                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setSkills((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label={`Remove ${req.skillName}`}
                        className="text-[#77717D] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-[#EEE9EF] px-5 py-2 text-xs font-medium text-[#18151C]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextFromStep2}
                  className="rounded-full bg-[#18151C] text-white px-6 py-2.5 text-sm font-medium cursor-pointer"
                >
                  Next: Outcomes
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="proj-outcomes" className="block text-xs font-medium text-[#4C4752] mb-1">
                  Expected Deliverables (one per line)
                </label>
                <textarea
                  id="proj-outcomes"
                  rows={4}
                  value={outcomesText}
                  onChange={(e) => setOutcomesText(e.target.value)}
                  className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3.5 py-2.5 text-sm text-[#18151C]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="proj-type" className="block text-xs font-medium text-[#4C4752] mb-1">
                    Project Type
                  </label>
                  <select
                    id="proj-type"
                    value={projectType}
                    onChange={(e) =>
                      setProjectType(
                        e.target.value as
                          | 'Capstone Project'
                          | 'Industry Internship'
                          | 'Applied Research'
                      )
                    }
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C]"
                  >
                    <option value="Capstone Project">Capstone Project</option>
                    <option value="Industry Internship">Industry Internship</option>
                    <option value="Applied Research">Applied Research</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="proj-level" className="block text-xs font-medium text-[#4C4752] mb-1">
                    Preferred Student Level
                  </label>
                  <select
                    id="proj-level"
                    value={preferredLevel}
                    onChange={(e) =>
                      setPreferredLevel(
                        e.target.value as
                          | '3rd Year+'
                          | 'Final Year'
                          | 'Open to All Engineering Years'
                      )
                    }
                    className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C]"
                  >
                    <option value="3rd Year+">3rd Year+</option>
                    <option value="Final Year">Final Year</option>
                    <option value="Open to All Engineering Years">
                      Open to All Engineering Years
                    </option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-4 flex items-start gap-2.5 text-xs text-[#5B5561]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Publishing adds this challenge directly to Student & Faculty discovery with an automatic 4-factor project difficulty calculation and default 5-stage milestones.
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-full border border-[#EEE9EF] px-5 py-2 text-xs font-medium text-[#18151C]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-6 py-2.5 text-sm font-medium pill-shadow cursor-pointer"
                >
                  Save & Publish Project
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </WorkspaceLayout>
  );
}
