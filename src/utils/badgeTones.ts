import type {
  ApplicationStatus,
  DifficultyTier,
  MentorshipStatus,
  MilestoneStatus,
  SkillClassification,
} from '../types/domain';

export type BadgeTone =
  | 'neutral'
  | 'pink'
  | 'lavender'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export function getDifficultyTone(tier: DifficultyTier): BadgeTone {
  if (tier === 'Low') return 'success';
  if (tier === 'Medium') return 'warning';
  return 'pink';
}

export function getSkillClassificationTone(c: SkillClassification): BadgeTone {
  switch (c) {
    case 'Direct Match':
      return 'success';
    case 'Proficiency Gap':
      return 'warning';
    case 'Partially Available':
      return 'lavender';
    case 'Missing':
      return 'danger';
  }
}

export function getApplicationStatusTone(status: ApplicationStatus): BadgeTone {
  switch (status) {
    case 'Selected':
      return 'success';
    case 'Shortlisted':
      return 'pink';
    case 'Submitted':
      return 'lavender';
    case 'Rejected':
      return 'danger';
  }
}

export function getMilestoneStatusTone(status: MilestoneStatus): BadgeTone {
  switch (status) {
    case 'Completed':
      return 'success';
    case 'In Progress':
      return 'pink';
    case 'Not Started':
      return 'neutral';
  }
}

export function getMentorshipStatusTone(status: MentorshipStatus): BadgeTone {
  switch (status) {
    case 'Accepted':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'Declined':
      return 'danger';
  }
}
