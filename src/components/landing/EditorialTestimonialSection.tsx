import { useState } from 'react';

interface TestimonialItem {
  org: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  perspective: string;
  accentBg: string;
  accentText: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    org: 'AgroPulse Technologies',
    quote:
      'Skill-gap transparency saved weeks of screening. We saw immediately which students brought strong Python and SQL foundations and where complementary vision teammates were needed.',
    name: 'Meenakshi Iyer',
    role: 'Engineering Lead · Fictional Partner Company',
    initials: 'MI',
    perspective: 'Company',
    accentBg: '#FCE4EF',
    accentText: '#B83B7B',
  },
  {
    org: 'Pune Institute of Engineering',
    quote:
      'Instead of building another isolated academic project, our team worked against a real field-imaging brief with clear metrics, weekly feedback, and defined milestone ownership.',
    name: 'Aarav Menon',
    role: 'Final-Year B.Tech Student · Illustrative Demo Story',
    initials: 'AM',
    perspective: 'Student',
    accentBg: '#EEE8FB',
    accentText: '#5A45A2',
  },
  {
    org: 'Bengaluru Institute of Computational Sciences',
    quote:
      'Seeing project requirements mapped directly to my research areas made it effortless to advise two cohorts where academic depth genuinely shaped the outcome.',
    name: 'Dr. Raghavendra Rao',
    role: 'Associate Professor · Illustrative Faculty Story',
    initials: 'RR',
    perspective: 'Faculty',
    accentBg: '#F7D6E6',
    accentText: '#9F2F68',
  },
];

export function EditorialTestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 bg-[#FAF8FA] border-y border-[#EEE9EF]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-10">
        {/* Small centered brand/org mark */}
        <div className="inline-flex items-center gap-2.5 text-[#D94F96]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="9" cy="12" r="4.5" stroke="#D94F96" strokeWidth="2.1" />
            <circle cx="15" cy="12" r="4.5" stroke="#7E67C8" strokeWidth="2.1" />
          </svg>
          <span className="font-display text-base font-semibold tracking-tight text-[#18151C]">
            {current.org}
          </span>
        </div>

        {/* Centered large editorial serif quote */}
        <blockquote className="font-serif-editorial text-3xl sm:text-4xl lg:text-[46px] text-[#18151C] leading-[1.2] max-w-3xl mx-auto">
          “{current.quote}”
        </blockquote>

        {/* Centered author avatar + name + role */}
        <div className="inline-flex items-center gap-3.5 text-left pt-1">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold border border-[#EEE9EF]"
            style={{ backgroundColor: current.accentBg, color: current.accentText }}
          >
            {current.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-[#18151C]">{current.name}</p>
            <p className="text-xs text-[#6E6875] mt-0.5">{current.role}</p>
          </div>
        </div>

        {/* Subtle underline perspective switcher (Student / Company / Faculty) */}
        <div className="pt-4 flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-6 border-b border-[#E8E1EA]">
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.perspective}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`pb-2.5 text-xs font-semibold uppercase tracking-[0.12em] border-b-2 -mb-px transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D94F96] text-[#18151C]'
                      : 'border-transparent text-[#8A8391] hover:text-[#18151C]'
                  }`}
                >
                  {item.perspective}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#8A8391]">
            Illustrative prototype perspectives from fictional institutions and companies.
          </p>
        </div>
      </div>
    </section>
  );
}
