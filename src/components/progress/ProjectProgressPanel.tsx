import { Calendar, CheckCircle2, Circle, Clock } from 'lucide-react';
import type { Milestone, MilestoneStatus } from '../../types/domain';
import { Badge } from '../common/Badge';
import { getMilestoneStatusTone } from '../../utils/badgeTones';
import { ProgressBar } from '../common/ProgressBar';

interface ProjectProgressPanelProps {
  milestones: Milestone[];
  editable?: boolean;
  onUpdateStatus?: (milestoneId: string, status: MilestoneStatus) => void;
}

const STATUS_OPTIONS: MilestoneStatus[] = ['Not Started', 'In Progress', 'Completed'];

export function ProjectProgressPanel({
  milestones,
  editable = false,
  onUpdateStatus,
}: ProjectProgressPanelProps) {
  const ordered = [...milestones].sort((a, b) => a.order - b.order);
  const completedCount = ordered.filter((m) => m.status === 'Completed').length;
  const inProgressItem = ordered.find((m) => m.status === 'In Progress');

  // Give half credit for In Progress milestones so progress feels responsive
  const weightedPoints = ordered.reduce(
    (sum, m) => sum + (m.status === 'Completed' ? 1 : m.status === 'In Progress' ? 0.5 : 0),
    0
  );
  const progressPercent =
    ordered.length > 0 ? Math.round((weightedPoints / ordered.length) * 100) : 0;

  const currentPhase =
    completedCount === ordered.length && ordered.length > 0
      ? 'Completed'
      : inProgressItem?.title ?? ordered.find((m) => m.status === 'Not Started')?.title ?? 'Kickoff';

  return (
    <div className="card-surface rounded-2xl p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#77717D]">
            Project Progress
          </p>
          <h3 className="font-display text-lg font-semibold text-[#18151C] mt-0.5">
            Current Phase: {currentPhase}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-display text-2xl font-bold text-[#18151C]">
              {progressPercent}%
            </p>
            <p className="text-xs text-[#77717D]">
              {completedCount} of {ordered.length} milestones done
            </p>
          </div>
        </div>
      </div>

      <ProgressBar value={progressPercent} label="Project milestone completion" />

      {ordered.length === 0 ? (
        <p className="text-sm text-[#77717D]">No milestones configured for this project yet.</p>
      ) : (
        <div className="space-y-2.5">
          {ordered.map((ms) => {
            const Icon =
              ms.status === 'Completed'
                ? CheckCircle2
                : ms.status === 'In Progress'
                  ? Clock
                  : Circle;
            const iconColor =
              ms.status === 'Completed'
                ? 'text-emerald-600'
                : ms.status === 'In Progress'
                  ? 'text-[#D94F96]'
                  : 'text-[#B5AFBC]';

            return (
              <div
                key={ms.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#EEE9EF] bg-[#FAF8FA]/70 px-4 py-3"
              >
                <div className="flex items-start gap-3">
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-[#18151C]">
                        {ms.order}. {ms.title}
                      </span>
                      <Badge tone={getMilestoneStatusTone(ms.status)}>{ms.status}</Badge>
                    </div>
                    <p className="text-xs text-[#77717D] mt-0.5">{ms.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pl-7 sm:pl-0">
                  <span className="inline-flex items-center gap-1 text-xs text-[#77717D]">
                    <Calendar className="w-3.5 h-3.5" />
                    {ms.dueDate}
                  </span>

                  {editable && onUpdateStatus && (
                    <select
                      aria-label={`Update status for ${ms.title}`}
                      value={ms.status}
                      onChange={(e) =>
                        onUpdateStatus(ms.id, e.target.value as MilestoneStatus)
                      }
                      className="rounded-lg border border-[#EEE9EF] bg-white px-2.5 py-1 text-xs font-medium text-[#18151C] focus:border-[#E96BA8] focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
