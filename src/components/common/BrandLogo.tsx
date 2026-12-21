import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';

interface BrandLogoProps {
  to?: string;
  compact?: boolean;
}

export function BrandLogo({ to = '/', compact = false }: BrandLogoProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E96BA8] rounded-full pr-1"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FCE4EF] via-[#F7D6E6] to-[#EEE8FB] border border-[#EEE9EF] shadow-xs transition-transform duration-200 group-hover:scale-105">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="12" r="5" stroke="#D94F96" strokeWidth="2.2" />
          <circle cx="15" cy="12" r="5" stroke="#7E67C8" strokeWidth="2.2" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-[#18151C]">
          {BRAND_CONFIG.name}
        </span>
      )}
    </Link>
  );
}
