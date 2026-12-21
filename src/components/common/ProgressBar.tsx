interface ProgressBarProps {
  value: number; // 0 to 100
  label?: string;
  tone?: 'pink' | 'lavender' | 'emerald' | 'amber';
  heightClass?: string;
}

const BAR_COLORS: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  pink: 'bg-gradient-to-r from-[#E96BA8] to-[#D94F96]',
  lavender: 'bg-gradient-to-r from-[#9C86E6] to-[#7E67C8]',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
};

export function ProgressBar({
  value,
  label,
  tone = 'pink',
  heightClass = 'h-2',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label ?? 'Progress'}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full bg-[#F3EFF4] ${heightClass}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${BAR_COLORS[tone]}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
