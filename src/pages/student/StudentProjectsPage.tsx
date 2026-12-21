import { LayoutGrid, List, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { useDemo } from '../../context/DemoContext';
import { CANONICAL_SKILLS } from '../../data/demoSkills';
import type { DifficultyTier, ProjectDomain } from '../../types/domain';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';
import { evaluateStudentProjectCompatibility } from '../../utils/skillMatching';

const DOMAIN_OPTIONS: Array<'All' | ProjectDomain> = [
  'All',
  'AI & Computer Vision',
  'Energy & IoT',
  'Industrial Automation',
  'Data & Retail Analytics',
  'Supply Chain & Optimization',
  'EdTech & Accessibility',
];

export function StudentProjectsPage() {
  const { state, activeStudent } = useDemo();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [domainFilter, setDomainFilter] = useState<'All' | ProjectDomain>('All');
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyTier>('All');
  const [sortBy, setSortBy] = useState<'compatibility' | 'difficulty' | 'duration'>(
    'compatibility'
  );
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const companyMap = useMemo(
    () => new Map(state.companies.map((c) => [c.id, c])),
    [state.companies]
  );

  const appByProjectId = useMemo(
    () =>
      new Map(
        state.applications
          .filter((a) => a.studentId === activeStudent.id)
          .map((a) => [a.projectId, a])
      ),
    [state.applications, activeStudent.id]
  );

  const enrichedProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    return state.projects
      .map((project) => ({
        project,
        company: companyMap.get(project.companyId),
        compat: evaluateStudentProjectCompatibility(activeStudent, project),
        difficulty: calculateProjectDifficulty(project, state.students),
      }))
      .filter(({ project, company, difficulty }) => {
        if (domainFilter !== 'All' && project.domain !== domainFilter) return false;
        if (difficultyFilter !== 'All' && difficulty.tier !== difficultyFilter) return false;
        if (
          skillFilter !== 'All' &&
          !project.requiredSkills.some((r) => r.skillName === skillFilter)
        ) {
          return false;
        }
        if (!q) return true;
        return (
          project.title.toLowerCase().includes(q) ||
          project.summary.toLowerCase().includes(q) ||
          project.domain.toLowerCase().includes(q) ||
          (company?.name.toLowerCase().includes(q) ?? false) ||
          project.requiredSkills.some((r) => r.skillName.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'compatibility') {
          return b.compat.compatibilityScore - a.compat.compatibilityScore;
        }
        if (sortBy === 'difficulty') {
          return a.difficulty.score - b.difficulty.score;
        }
        return a.project.durationWeeks - b.project.durationWeeks;
      });
  }, [
    state.projects,
    state.students,
    companyMap,
    activeStudent,
    query,
    domainFilter,
    difficultyFilter,
    skillFilter,
    sortBy,
  ]);

  const resetFilters = () => {
    setQuery('');
    setDomainFilter('All');
    setSkillFilter('All');
    setDifficultyFilter('All');
    setSortBy('compatibility');
  };

  return (
    <WorkspaceLayout role="student">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Project Discovery</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              Explore Industry Challenges
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Showing personal compatibility for <strong className="text-[#18151C]">{activeStudent.name}</strong> and project-level difficulty.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-white border border-[#EEE9EF] p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setLayout('grid')}
              aria-label="Grid view"
              className={`rounded-full p-2 transition-colors cursor-pointer ${
                layout === 'grid'
                  ? 'bg-[#FCE4EF] text-[#B83B7B]'
                  : 'text-[#77717D] hover:text-[#18151C]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('list')}
              aria-label="List view"
              className={`rounded-full p-2 transition-colors cursor-pointer ${
                layout === 'list'
                  ? 'bg-[#FCE4EF] text-[#B83B7B]'
                  : 'text-[#77717D] hover:text-[#18151C]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#77717D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Search projects"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by project, company, or skill..."
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] pl-10 pr-4 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by skill"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
              >
                <option value="All">All Skills</option>
                {CANONICAL_SKILLS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by difficulty"
                value={difficultyFilter}
                onChange={(e) =>
                  setDifficultyFilter(e.target.value as 'All' | DifficultyTier)
                }
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
              >
                <option value="All">All Difficulty</option>
                <option value="Low">Low (0–39)</option>
                <option value="Medium">Medium (40–69)</option>
                <option value="High">High (70–100)</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#77717D] shrink-0" />
              <select
                aria-label="Sort projects"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'compatibility' | 'difficulty' | 'duration'
                  )
                }
                className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] px-3 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
              >
                <option value="compatibility">Sort: Highest Compatibility</option>
                <option value="difficulty">Sort: Lowest Difficulty</option>
                <option value="duration">Sort: Shortest Duration</option>
              </select>
            </div>
          </div>

          {/* Domain Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {DOMAIN_OPTIONS.map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setDomainFilter(dom)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  domainFilter === dom
                    ? 'bg-[#18151C] text-white'
                    : 'bg-[#FAF8FA] border border-[#EEE9EF] text-[#5B5561] hover:bg-[#FCE4EF] hover:text-[#B83B7B]'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between text-xs text-[#77717D]">
          <span>
            Showing {enrichedProjects.length} of {state.projects.length} industry projects
          </span>
          {(query || domainFilter !== 'All' || skillFilter !== 'All' || difficultyFilter !== 'All') && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#D94F96] hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Results */}
        {enrichedProjects.length === 0 ? (
          <div className="card-surface rounded-2xl p-12 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#18151C]">
              No matching projects found
            </p>
            <p className="text-sm text-[#77717D]">
              Try clearing one of your skill or domain filters to broaden your matches.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-[#E96BA8] text-white px-5 py-2 text-xs font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={
              layout === 'grid' ? 'grid gap-5 md:grid-cols-2' : 'flex flex-col gap-4'
            }
          >
            {enrichedProjects.map(({ project, company, compat, difficulty }) => (
              <ProjectCard
                key={project.id}
                project={project}
                company={company}
                compatibilityScore={compat.compatibilityScore}
                compatibilityLabel="Match"
                difficulty={difficulty}
                applicationStatus={appByProjectId.get(project.id)?.status}
                to={`/student/projects/${project.id}`}
                layout={layout}
              />
            ))}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
