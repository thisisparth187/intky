interface MetricCardProps {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  toneClass: string;
}

export function MetricCard({ label, value, icon: Icon, toneClass }: MetricCardProps) {
  return (
    <div className="card-surface rounded-xl p-5 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#77717D]">
          {label}
        </p>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${toneClass}`}
        >
          <Icon className="w-3.5 h-3.5" />
        </span>
      </div>
      <div>
        <p className="font-serif-editorial text-4xl leading-none text-[#18151C] tabular-nums">
          {value}
        </p>
        <div className="mt-2.5 h-[2px] w-6 bg-[#F2BDD8]" aria-hidden="true" />
      </div>
    </div>
  );
}
