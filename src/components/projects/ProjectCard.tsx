import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ApplicationStatus, Company, DifficultyBreakdown, Project } from '../../types/domain';
import { Badge } from '../common/Badge';
import { getApplicationStatusTone, getDifficultyTone } from '../../utils/badgeTones';

interface ProjectCardProps {
  project: Project;
  company?: Company;
  compatibilityScore?: number;
  compatibilityLabel?: string;
  difficulty: DifficultyBreakdown;
  applicationStatus?: ApplicationStatus;
  to: string;
  ctaLabel?: string;
  layout?: 'grid' | 'list';
  applicantCount?: number;
}

export function ProjectCard({
  project,
  company,
  compatibilityScore,
  compatibilityLabel = 'Fit',
  difficulty,
  applicationStatus,
  to,
  ctaLabel = 'Open brief',
  layout = 'grid',
  applicantCount,
}: ProjectCardProps) {
  const isList = layout === 'list';

  return (
    <article
      className={`card-surface card-surface-interactive rounded-xl p-6 flex ${
        isList ? 'flex-col md:flex-row md:items-center md:justify-between gap-6' : 'flex-col justify-between gap-5'
      }`}
    >
      <div className={isList ? 'flex-1 min-w-0' : ''}>
        {/* Top row: company text & quiet metric */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#6E6875] truncate">
              {company?.name ?? 'Partner Organization'}
              <span className="mx-2 text-[#D5CDD8]">/</span>
              <span>{project.domain}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {applicationStatus && (
              <Badge tone={getApplicationStatusTone(applicationStatus)}>
                {applicationStatus}
              </Badge>
            )}
            {compatibilityScore !== undefined && (
              <span className="text-xs font-semibold tabular-nums text-[#D94F96]">
                {compatibilityScore}% {compatibilityLabel}
              </span>
            )}
          </div>
        </div>

        {/* Title & Summary */}
        <div className="mt-3">
          <Link
            to={to}
            className="font-display text-lg font-semibold text-[#18151C] hover:text-[#D94F96] transition-colors line-clamp-2"
          >
            {project.title}
          </Link>
          <p className="mt-2 text-sm text-[#6E6875] line-clamp-2 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Clean plain-text skill row */}
        <p className="mt-4 text-xs text-[#4C4752] leading-relaxed">
          <span className="text-[#948D9A] mr-2">Skills:</span>
          {project.requiredSkills.slice(0, 4).map((r) => r.skillName).join(' · ')}
          {project.requiredSkills.length > 4 && (
            <span className="text-[#948D9A]"> +{project.requiredSkills.length - 4} more</span>
          )}
        </p>
      </div>

      {/* Footer metadata & link */}
      <div
        className={`flex items-center justify-between gap-3 ${
          isList
            ? 'md:flex-col md:items-end md:justify-center shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#EEE9EF]'
            : 'pt-4 border-t border-[#EEE9EF]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6E6875]">
          <span>{project.durationLabel}</span>
          <span className="text-[#D5CDD8]" aria-hidden="true">|</span>
          <Badge tone={getDifficultyTone(difficulty.tier)}>
            {difficulty.tier} · {difficulty.score}
          </Badge>
          {applicantCount !== undefined && (
            <>
              <span className="text-[#D5CDD8]" aria-hidden="true">|</span>
              <span>{applicantCount} applicants</span>
            </>
          )}
        </div>

        <Link
          to={to}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#18151C] hover:text-[#D94F96] transition-colors shrink-0 group"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
