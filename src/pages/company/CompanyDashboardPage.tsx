import {
  Activity,
  ArrowRight,
  FolderKanban,
  PlusCircle,
  Clock,
  UserCheck,
  Users,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { MetricCard } from '../../components/common/MetricCard';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { useDemo } from '../../context/DemoContext';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';

export function CompanyDashboardPage() {
  const { state, activeCompany, setActiveCompanyId } = useDemo();

  const companyProjects = useMemo(
    () => state.projects.filter((p) => p.companyId === activeCompany.id),
    [state.projects, activeCompany.id]
  );

  const companyProjectIds = useMemo(
    () => new Set(companyProjects.map((p) => p.id)),
    [companyProjects]
  );

  const companyApps = useMemo(
    () => state.applications.filter((a) => companyProjectIds.has(a.projectId)),
    [state.applications, companyProjectIds]
  );

  const shortlistedCount = companyApps.filter(
    (a) => a.status === 'Shortlisted' || a.status === 'Selected'
  ).length;
  const inProgressCount = companyProjects.filter((p) => p.status === 'Active').length;

  return (
    <WorkspaceLayout role="company">
      <div className="space-y-8">
        {/* Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Badge tone="lavender">Company Overview</Badge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18151C] mt-2">
              {activeCompany.name}
            </h1>
            <p className="text-sm text-[#77717D] mt-1">
              {activeCompany.industry} · {activeCompany.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Switch demo company"
              value={activeCompany.id}
              onChange={(e) => setActiveCompanyId(e.target.value)}
              className="rounded-xl border border-[#EEE9EF] bg-white px-3 py-2 text-xs font-medium text-[#18151C]"
            >
              {state.companies.map((c) => (
                <option key={c.id} value={c.id}>
                  Company: {c.name}
                </option>
              ))}
            </select>

            <Link
              to="/company/projects/new"
              className="inline-flex items-center gap-2 rounded-full bg-[#E96BA8] hover:bg-[#D94F96] text-white px-5 py-2.5 text-sm font-medium pill-shadow"
            >
              <PlusCircle className="w-4 h-4" />
              Post a Project
            </Link>
          </div>
        </section>

        {/* Summary Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Published Projects"
            value={String(companyProjects.length)}
            icon={FolderKanban}
            toneClass="bg-[#FCE4EF] text-[#B83B7B]"
          />
          <MetricCard
            label="Total Applicants"
            value={String(companyApps.length)}
            icon={Users}
            toneClass="bg-[#EEE8FB] text-[#5A45A2]"
          />
          <MetricCard
            label="Shortlisted / Selected"
            value={String(shortlistedCount)}
            icon={UserCheck}
            toneClass="bg-[#ECFDF5] text-[#047857]"
          />
          <MetricCard
            label="Projects in Progress"
            value={String(inProgressCount)}
            icon={Clock}
            toneClass="bg-[#F7D6E6] text-[#B83B7B]"
          />
        </section>

        {/* Projects + Activity */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#18151C]">
                Your Industry Challenges
              </h2>
              <Link
                to="/company/projects"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#D94F96] hover:underline"
              >
                Manage all
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid gap-4">
              {companyProjects.map((project) => {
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
                    ctaLabel="Manage Project"
                  />
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#D94F96]" />
              <h2 className="font-display text-xl font-semibold text-[#18151C]">
                Recent Activity
              </h2>
            </div>

            <div className="card-surface rounded-2xl p-5 space-y-3">
              {state.activityFeed.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#FAF8FA] border border-[#EEE9EF] p-3 text-xs"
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
        </section>
      </div>
    </WorkspaceLayout>
  );
}
