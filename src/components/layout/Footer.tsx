import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-[#EEE9EF] pt-16 pb-10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Main Grid matching architectural reference */}
        <div className="relative pb-14 lg:pb-16">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Left Brand + Editorial Statement */}
            <div className="lg:col-span-5 space-y-5 pr-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="12" r="5" stroke="#D94F96" strokeWidth="2.3" />
                  <circle cx="15" cy="12" r="5" stroke="#7E67C8" strokeWidth="2.3" />
                </svg>
                <span className="font-display text-lg font-bold tracking-[0.04em] uppercase text-[#18151C]">
                  {BRAND_CONFIG.name}
                </span>
              </Link>

              <p className="text-sm sm:text-base text-[#5B5561] leading-relaxed max-w-sm">
                Every engineering breakthrough starts with a real problem. Let's build a
                space where students, faculty, and industry collaborate meaningfully.
              </p>
            </div>

            {/* Right 3 Columns with thin vertical hairline dividers */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div className="sm:border-l sm:border-[#EEE9EF] sm:pl-7">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D94F96]">
                  Platform
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#18151C]">
                  <li>
                    <a
                      href="/#discover-projects"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Project Discovery
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#intelligence"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Skill Matching
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#how-it-works"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Team Formation
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#testimonials"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Outcomes
                    </a>
                  </li>
                </ul>
              </div>

              <div className="sm:border-l sm:border-[#EEE9EF] sm:pl-7">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D94F96]">
                  Workspaces
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#18151C]">
                  <li>
                    <Link
                      to="/login?role=student"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      For Students
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/login?role=company"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      For Companies
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/login?role=faculty"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      For Faculty
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/student/projects"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Open Briefs
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="sm:border-l sm:border-[#EEE9EF] sm:pl-7 col-span-2 sm:col-span-1">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D94F96]">
                  Resources
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#18151C]">
                  <li>
                    <a
                      href="/#intelligence"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Scoring Formula
                    </a>
                  </li>
                  <li>
                    <Link
                      to="/company/projects/new"
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Submit a Brief
                    </Link>
                  </li>
                  <li>
                    <a
                      href={`mailto:${BRAND_CONFIG.contactEmail}`}
                      className="hover:text-[#D94F96] transition-colors"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Signature curved architectural hairline with left + crosshair */}
          <div className="relative mt-14 flex items-center" aria-hidden="true">
            <span className="text-xl leading-none font-light text-[#E3C9D6] select-none -mr-1">
              +
            </span>
            <div className="flex-1 h-px bg-[#EEE9EF]" />
            <div className="hidden sm:block absolute right-0 bottom-0 h-28 w-10 rounded-br-3xl border-r border-b border-[#EEE9EF] pointer-events-none" />
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#77717D]">
            © 2027 {BRAND_CONFIG.name.toUpperCase()} PROTOTYPE, SYNTHETIC DEMO DATASET.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E6875] hover:text-[#18151C] transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D94F96] group-hover:bg-[#C23E83] text-white shadow-[0_8px_20px_-6px_rgba(217,79,150,0.45)] transition-transform duration-200 group-hover:-translate-y-0.5">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
