import { useState } from 'react';

/**
 * Client-safe Logo.dev publishable token (pk_).
 * Secret keys (sk_) must never be embedded in frontend code.
 */
const LOGO_DEV_PUBLISHABLE_TOKEN = 'pk_H-lf1z_7R36u6_YQr-7nnA';

interface MarqueeCompany {
  name: string;
  domain: string;
}

const MARQUEE_COMPANIES: MarqueeCompany[] = [
  { name: 'Google', domain: 'google.com' },
  { name: 'Microsoft', domain: 'microsoft.com' },
  { name: 'NVIDIA', domain: 'nvidia.com' },
  { name: 'Bosch', domain: 'bosch.com' },
  { name: 'Siemens', domain: 'siemens.com' },
  { name: 'Intel', domain: 'intel.com' },
  { name: 'Qualcomm', domain: 'qualcomm.com' },
  { name: 'TCS', domain: 'tcs.com' },
  { name: 'Infosys', domain: 'infosys.com' },
  { name: 'Adobe', domain: 'adobe.com' },
];

export function CompanyLogoMarquee() {
  const [failedDomains, setFailedDomains] = useState<Set<string>>(() => new Set());

  const handleImageError = (domain: string) => {
    setFailedDomains((prev) => {
      const next = new Set(prev);
      next.add(domain);
      return next;
    });
  };

  // Duplicate list once for seamless infinite right-to-left scrolling
  const trackItems = [...MARQUEE_COMPANIES, ...MARQUEE_COMPANIES];

  return (
    <section
      aria-label="Company logo marquee"
      className="py-14 sm:py-16 bg-white border-b border-[#EEE9EF] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-9 text-center">
        <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[#77717D]">
          Inspired by engineering challenges across industries (illustrative demo logos)
        </p>
      </div>

      <div className="marquee-wrapper marquee-fade-mask relative w-full overflow-hidden">
        <div className="animate-marquee-rtl items-center">
          {trackItems.map((company, index) => {
            const logoSrc = `https://img.logo.dev/${company.domain}?token=${LOGO_DEV_PUBLISHABLE_TOKEN}&size=256&format=png`;
            const isFailed = failedDomains.has(company.domain);
            const isDuplicate = index >= MARQUEE_COMPANIES.length;

            return (
              <div
                key={`${company.domain}-${index}`}
                aria-hidden={isDuplicate}
                className="flex items-center gap-4 px-10 sm:px-14 shrink-0 select-none group"
              >
                {isFailed ? (
                  <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-[#FAF8FA] border border-[#EEE9EF] text-sm font-bold text-[#77717D]">
                    {company.name.slice(0, 2).toUpperCase()}
                  </span>
                ) : (
                  <img
                    src={logoSrc}
                    alt={isDuplicate ? '' : `${company.name} logo`}
                    loading="lazy"
                    decoding="async"
                    width={64}
                    height={64}
                    onError={() => handleImageError(company.domain)}
                    className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-2xl grayscale opacity-65 transition-opacity duration-200 group-hover:opacity-95"
                  />
                )}
                <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#77717D] group-hover:text-[#18151C] transition-colors whitespace-nowrap">
                  {company.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
