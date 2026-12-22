import { PlusCircle, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { useDemo } from '../../context/DemoContext';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';

export function CompanyProjectsPage() {
  const { state, activeCompany } = useDemo();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const companyProjects = useMemo(
    () => state.projects.filter((p) => p.companyId === activeCompany.id),
    [state.projects, activeCompany.id]
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companyProjects;
    return companyProjects.filter(
      (project) =>
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.domain.toLowerCase().includes(q) ||
        activeCompany.name.toLowerCase().includes(q) ||
        project.requiredSkills.some((r) => r.skillName.toLowerCase().includes(q))
    );
  }, [companyProjects, activeCompany.name, query]);

  return (
    <WorkspaceLayout role="company">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="pink">Challenge Portfolio</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              My Projects
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              Manage published challenges, review applicants, and track cohort milestones.
            </p>
          </div>
          <Link
            to="/company/projects/new"
            className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2.5 text-sm font-medium pill-shadow self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            Post a Project
          </Link>
        </div>

        {/* Search */}
        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#77717D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Search company projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your projects by title, domain, or skill..."
              className="w-full rounded-xl border border-[#EEE9EF] bg-[#FAF8FA] pl-10 pr-4 py-2.5 text-sm text-[#18151C] focus:bg-white focus:border-[#E96BA8] focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-[#77717D]">
            <span>
              Showing {filteredProjects.length} of {companyProjects.length} company projects
            </span>
            {query.trim() && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="font-medium text-[#D94F96] hover:underline cursor-pointer"
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="card-surface rounded-2xl p-12 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#18151C]">
              No matching projects found
            </p>
            <p className="text-sm text-[#77717D]">
              Try clearing your search query to view all published company projects.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full bg-[#E96BA8] text-white px-5 py-2 text-xs font-medium cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const diff = calculateProjectDifficulty(project, state.students);
              const appCount = state.applications.filter(
                (a) => a.projectId === project.id
              ).length;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  company={activeCompany}
                  difficulty={diff}
                  applicantCount={appCount}
                  to={`/company/projects/${project.id}`}
                  ctaLabel="Inspect & Manage"
                />
              );
            })}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
