import { ArrowUp, ArrowUpRight, Check, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';

interface FooterLinkItem {
  label: string;
  to: string;
  external?: boolean;
  isMailto?: boolean;
}

interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Skill-Gap Engine', to: '/#intelligence' },
      { label: 'Explainable Matching', to: '/#intelligence' },
      { label: 'Difficulty Scoring', to: '/#intelligence' },
      { label: 'How It Works', to: '/#how-it-works' },
      { label: 'Team Formation', to: '/#for-users' },
    ],
  },
  {
    heading: 'Workspaces',
    links: [
      { label: 'Student Workspace', to: '/login?role=student', external: true },
      { label: 'Company Workspace', to: '/login?role=company', external: true },
      { label: 'Faculty Workspace', to: '/login?role=faculty', external: true },
      { label: 'Open Industry Briefs', to: '/login?requireLogin=1', external: true },
      { label: 'Post a Problem Brief', to: '/login?role=company', external: true },
      { label: 'Become a Mentor', to: '/login?role=faculty', external: true },
    ],
  },
  {
    heading: 'Capabilities',
    links: [
      { label: 'AI Skill Extraction', to: '/#intelligence' },
      { label: 'Proficiency Gap Matrix', to: '/#intelligence' },
      { label: 'GitHub & LinkedIn Sync', to: '/login?role=student' },
      { label: 'Complementary Squads', to: '/#how-it-works' },
      { label: 'Milestone Tracking', to: '/#how-it-works' },
      { label: 'Cohort Outcomes', to: '/#testimonials' },
    ],
  },
  {
    heading: 'Governance',
    links: [
      { label: 'Academic Integrity', to: '/#how-it-works' },
      { label: 'Transparent Rubrics', to: '/#intelligence' },
      { label: 'Role-Based Access', to: '/login', external: true },
      { label: 'Partner Guidelines', to: '/#testimonials' },
      { label: 'Brief Moderation', to: '/#for-users' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      {
        label: 'Contact Support',
        to: `mailto:${BRAND_CONFIG.contactEmail}`,
        isMailto: true,
      },
      {
        label: 'Campus Onboarding',
        to: `mailto:${BRAND_CONFIG.contactEmail}?subject=Campus%20Onboarding`,
        isMailto: true,
      },
      {
        label: 'Industry Inquiries',
        to: '/login?role=company',
        external: true,
      },
    ],
  },
];

function BridgeStickerArt() {
  return (
    <div
      className="relative inline-flex items-center justify-center select-none group"
      aria-hidden="true"
    >
      <svg
        width="310"
        height="136"
        viewBox="0 0 310 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[260px] sm:w-[300px] h-auto overflow-visible transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      >
        {/* Background offset colorful sticker badges */}
        <g transform="rotate(-7 95 45)">
          <rect
            x="28"
            y="14"
            width="136"
            height="42"
            rx="12"
            fill="#8B5CF6"
            stroke="#08070B"
            strokeWidth="3.5"
          />
          <circle cx="44" cy="35" r="5" fill="#E8F85B" />
        </g>

        <g transform="rotate(6 225 46)">
          <rect
            x="166"
            y="18"
            width="104"
            height="44"
            rx="22"
            fill="#38BDF8"
            stroke="#08070B"
            strokeWidth="3.5"
          />
          <path
            d="M244 33 L252 40 L244 47"
            stroke="#08070B"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g transform="rotate(4 148 92)">
          <rect
            x="44"
            y="62"
            width="216"
            height="54"
            rx="16"
            fill="#E96BA8"
            stroke="#08070B"
            strokeWidth="3.5"
          />
        </g>

        {/* Electric lime bottom-right accent tab */}
        <g transform="rotate(-8 258 98)">
          <rect
            x="228"
            y="78"
            width="58"
            height="34"
            rx="10"
            fill="#E8F85B"
            stroke="#08070B"
            strokeWidth="3"
          />
          <circle cx="246" cy="95" r="4.5" fill="none" stroke="#D94F96" strokeWidth="2.4" />
          <circle cx="255" cy="95" r="4.5" fill="none" stroke="#18151C" strokeWidth="2.4" />
        </g>

        {/* Sparkle & geometric doodles */}
        <path
          d="M22 66 L26 57 L30 66 L39 70 L30 74 L26 83 L22 74 L13 70 Z"
          fill="#E8F85B"
          stroke="#08070B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M286 24 L288 18 L290 24 L296 26 L290 28 L288 34 L286 28 L280 26 Z"
          fill="#E96BA8"
        />
        <circle cx="34" cy="108" r="5" fill="#38BDF8" stroke="#08070B" strokeWidth="2" />

        {/* Main layered wordmark sticker: PROJECT */}
        <g transform="rotate(-3 132 46)">
          <text
            x="48"
            y="53"
            fill="#08070B"
            stroke="#08070B"
            strokeWidth="9"
            strokeLinejoin="round"
            fontFamily="Plus Jakarta Sans, DM Sans, sans-serif"
            fontWeight="900"
            fontSize="30"
            letterSpacing="0.02em"
          >
            PROJECT
          </text>
          <text
            x="48"
            y="53"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, DM Sans, sans-serif"
            fontWeight="900"
            fontSize="30"
            letterSpacing="0.02em"
          >
            PROJECT
          </text>
        </g>

        {/* Main layered wordmark sticker: BRIDGE */}
        <g transform="rotate(2 146 92)">
          <text
            x="60"
            y="99"
            fill="#08070B"
            stroke="#08070B"
            strokeWidth="10"
            strokeLinejoin="round"
            fontFamily="Plus Jakarta Sans, DM Sans, sans-serif"
            fontWeight="900"
            fontSize="36"
            letterSpacing="0.03em"
          >
            BRIDGE
          </text>
          <text
            x="60"
            y="99"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, DM Sans, sans-serif"
            fontWeight="900"
            fontSize="36"
            letterSpacing="0.03em"
          >
            BRIDGE
          </text>
        </g>
      </svg>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#08070B]">
      {/* Upper Light Curtain: 5-column directory + copyright + disclaimer */}
      <div className="relative z-10 bg-[#F5F4F7] border-t border-[#EAE7EE] rounded-b-[28px] sm:rounded-b-[38px] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.55)]">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10 pt-16 sm:pt-20 pb-12 sm:pb-14">
          {/* 5-Column Directory */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[13px] font-semibold text-[#18151C] tracking-tight">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] leading-snug text-[#635D6A]">
                  {column.links.map((item) => {
                    const content = (
                      <>
                        <span>{item.label}</span>
                        {item.external && (
                          <ArrowUpRight className="w-3 h-3 text-[#9B94A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D94F96]" />
                        )}
                      </>
                    );

                    const className =
                      'group inline-flex items-center gap-1 hover:text-[#18151C] transition-colors';

                    if (item.isMailto) {
                      return (
                        <li key={item.label}>
                          <a href={item.to} className={className}>
                            {content}
                          </a>
                        </li>
                      );
                    }

                    if (item.to.startsWith('/#')) {
                      return (
                        <li key={item.label}>
                          <a href={item.to} className={className}>
                            {content}
                          </a>
                        </li>
                      );
                    }

                    return (
                      <li key={item.label}>
                        <Link to={item.to} className={className}>
                          {content}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright + Monochrome Social / Utility Icons */}
          <div className="mt-16 sm:mt-20 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-[#66606D]">
              © {BRAND_CONFIG.name} 2026. All rights reserved
            </p>

            <div className="flex items-center gap-5 text-[#2D2833]">
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                aria-label="Email Project Bridge"
                className="hover:text-[#D94F96] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Project Bridge on X"
                className="hover:text-[#D94F96] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Project Bridge on LinkedIn"
                className="hover:text-[#D94F96] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Project Bridge on GitHub"
                className="hover:text-[#D94F96] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DCD6E0] bg-white text-[#2D2833] hover:border-[#D94F96] hover:text-[#D94F96] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Fine Print Colophon */}
          <p className="mt-6 text-[11px] leading-relaxed text-[#888290]">
            Project Bridge connects industry engineering teams, university faculty mentors,
            and student builders around scoped real-world problem statements. Sample briefs,
            difficulty scores, and cohort profiles shown on this site illustrate end-to-end
            matching workflows; reach out at{' '}
            <a
              href={`mailto:${BRAND_CONFIG.contactEmail}`}
              className="underline decoration-[#CFC8D6] hover:text-[#18151C]"
            >
              {BRAND_CONFIG.contactEmail}
            </a>{' '}
            for campus or industry partner inquiries.
          </p>
        </div>
      </div>

      {/* Bottom Sticky Curtain Reveal: Deep dark banner unveiled as upper footer scrolls away */}
      <div className="sticky bottom-0 z-0 bg-[#08070B] text-white">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10 pt-20 sm:pt-24 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Sticker Collage Wordmark */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <BridgeStickerArt />
            </div>

            {/* Right Newsletter Headline + Pill Subscribe Bar */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.1] text-white max-w-xl">
                Get new project briefs and cohort updates in your inbox
              </h2>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl bg-[#1F1D24] border border-white/10 focus-within:border-[#E96BA8]/60 p-1.5 max-w-lg transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email address for Project Bridge updates"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-[#8E8898] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#E8F85B] hover:bg-[#F3FF82] active:scale-[0.98] text-[#18151C] font-semibold text-sm px-6 py-2.5 shrink-0 transition-all cursor-pointer"
                >
                  {subscribedEmail ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Subscribed</span>
                    </>
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </form>

              {subscribedEmail && (
                <p className="text-xs text-[#E8F85B] font-medium">
                  Subscribed {subscribedEmail} — monthly brief drops and cohort highlights are on the way.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
