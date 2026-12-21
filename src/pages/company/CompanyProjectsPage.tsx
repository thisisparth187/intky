import { PlusCircle } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { WorkspaceLayout } from '../../components/layout/WorkspaceLayout';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { useDemo } from '../../context/DemoContext';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';

export function CompanyProjectsPage() {
  const { state, activeCompany } = useDemo();

  const companyProjects = useMemo(
    () => state.projects.filter((p) => p.companyId === activeCompany.id),
    [state.projects, activeCompany.id]
  );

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

        <div className="grid gap-5 md:grid-cols-2">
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
                ctaLabel="Inspect & Manage"
              />
            );
          })}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
