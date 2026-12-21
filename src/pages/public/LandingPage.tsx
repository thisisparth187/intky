import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CompanyLogoMarquee } from '../../components/landing/CompanyLogoMarquee';
import { EditorialTestimonialSection } from '../../components/landing/EditorialTestimonialSection';
import { ExplainableStackSection } from '../../components/landing/ExplainableStackSection';
import { Footer } from '../../components/layout/Footer';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { useDemo } from '../../context/DemoContext';
import type { DemoRole, ProjectDomain } from '../../types/domain';
import { calculateProjectDifficulty } from '../../utils/projectDifficulty';
import { evaluateStudentProjectCompatibility } from '../../utils/skillMatching';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LANDING_DOMAINS: Array<'All' | ProjectDomain> = [
  'All',
  'AI & Computer Vision',
  'Energy & IoT',
  'Industrial Automation',
  'Data & Retail Analytics',
];

const HERO_ILLUSTRATIONS = [
  {
    src: '/illustrations/hero-mentor.png',
    alt: 'Mentor guiding a student on a laptop',
    label: '01 · Guidance',
    caption: 'Faculty & industry mentors review progress alongside student teams.',
    imgClass: 'object-cover object-center',
  },
  {
    src: '/illustrations/hero-planning.png',
    alt: 'Team organizing tasks on a project board',
    label: '02 · Execution',
    caption: 'Clear problem briefs turn into structured milestones and roles.',
    imgClass: 'object-cover object-center',
  },
  {
    src: '/illustrations/hero-review.png',
    alt: 'Team presenting concept and strategy around a whiteboard',
    label: '03 · Outcomes',
    caption: 'Cohorts present working solutions back to partner companies.',
    imgClass: 'object-cover object-center scale-[1.08]',
  },
];

export function LandingPage() {
  const { state, activeStudent, setRole } = useDemo();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  const [heroQuery, setHeroQuery] = useState('');
  const [discoverQuery, setDiscoverQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<'All' | ProjectDomain>('All');

  const companyMap = useMemo(
    () => new Map(state.companies.map((c) => [c.id, c])),
    [state.companies]
  );

  // Featured projects for public landing preview (clean, product-focused)
  const featuredProjects = useMemo(() => {
    const q = discoverQuery.trim().toLowerCase();
    return state.projects
      .filter((p) => {
        const matchesDomain = selectedDomain === 'All' || p.domain === selectedDomain;
        if (!matchesDomain) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q) ||
          p.requiredSkills.some((s) => s.skillName.toLowerCase().includes(q))
        );
      })
      .slice(0, 4);
  }, [state.projects, discoverQuery, selectedDomain]);

  // Real computed demo figures passed into the stacking Explainable Matching section
  const sampleProject =
    state.projects.find((p) => p.id === 'proj-plant-disease') ?? state.projects[0];
  const sampleCompat = useMemo(
    () => evaluateStudentProjectCompatibility(activeStudent, sampleProject),
    [activeStudent, sampleProject]
  );
  const sampleDifficulty = useMemo(
    () => calculateProjectDifficulty(sampleProject, state.students),
    [sampleProject, state.students]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 18,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,visibility',
        });

        ScrollTrigger.batch('.reveal-section', {
          start: 'top 86%',
          once: true,
          onEnter: (batch) => {
            gsap.from(batch, {
              y: 22,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.1,
              ease: 'power2.out',
              clearProps: 'transform,visibility',
            });
          },
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroQuery.trim()) {
      navigate(`/student/projects?q=${encodeURIComponent(heroQuery.trim())}`);
    } else {
      document.getElementById('discover-projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const enterWorkspace = (role: DemoRole) => {
    setRole(role);
    navigate(`/${role}/dashboard`);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-[#18151C]">
      <PublicNavbar />

      {/* Section 1: Centered Editorial Hero with Uploaded Illustrations */}
      <section className="relative bg-hero-pastel border-b border-[#EEE9EF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-tight text-[#18151C] leading-[1.08]">
              <span className="block">Where industry</span>
              <span className="my-1.5 inline-block -rotate-1 rounded-2xl bg-gradient-to-r from-[#E96BA8] to-[#D94F96] px-6 py-1 text-white shadow-[0_14px_28px_-10px_rgba(217,79,150,0.5)]">
                challenges
              </span>
              <span className="block">meet emerging talent.</span>
            </h1>

            <p className="hero-stagger mx-auto max-w-xl text-base sm:text-lg text-[#6E6875] leading-relaxed">
              One shared workspace connecting real company briefs, verified student skills,
              and faculty expertise from problem scoping through final delivery.
            </p>

            {/* Clean 3-action row (no AI icons, natural typography) */}
            <div className="hero-stagger flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/login?role=student')}
                className="rounded-full bg-white hover:bg-[#FAF8FA] border border-[#E6DFEA] px-5 py-2.5 text-sm font-medium text-[#18151C] shadow-xs transition-colors cursor-pointer"
              >
                Join as Student
              </button>

              <Link
                to="/student/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#18151C] hover:bg-[#2E2935] px-6 py-2.5 text-sm font-medium text-white shadow-md transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => navigate('/login?role=company')}
                className="rounded-full bg-white hover:bg-[#FAF8FA] border border-[#E6DFEA] px-5 py-2.5 text-sm font-medium text-[#18151C] shadow-xs transition-colors cursor-pointer"
              >
                Post a Problem
              </button>
            </div>

            {/* Minimal Search Field */}
            <form
              onSubmit={handleHeroSearch}
              className="hero-stagger pt-1 mx-auto max-w-md"
              role="search"
              aria-label="Search industry challenges"
            >
              <div className="flex items-center gap-2 rounded-full bg-white border border-[#E6DFEA] pl-4 pr-1.5 py-1.5 shadow-xs focus-within:border-[#D94F96]">
                <Search className="w-4 h-4 text-[#8A8391] shrink-0" />
                <input
                  id="hero-project-search"
                  name="hero-project-search"
                  type="search"
                  aria-label="Search challenges by skill or domain"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search briefs by skill or domain..."
                  className="flex-1 bg-transparent py-1 text-sm text-[#18151C] placeholder:text-[#948D9A] focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#FCE4EF] hover:bg-[#F7D6E6] text-[#B83B7B] px-4 py-1.5 text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* 3 Uploaded Collaboration Illustrations Triptych */}
          <div className="hero-stagger mt-14 sm:mt-16 grid gap-5 md:grid-cols-3">
            {HERO_ILLUSTRATIONS.map((item) => (
              <figure
                key={item.src}
                className="group rounded-2xl bg-white border border-[#EEE9EF] overflow-hidden shadow-[0_10px_28px_-14px_rgba(24,21,28,0.1)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7F6F8]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${item.imgClass}`}
                  />
                </div>
                <figcaption className="px-5 py-4 border-t border-[#EEE9EF] bg-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D94F96]">
                    {item.label}
                  </p>
                  <p className="text-sm text-[#4C4752] mt-1 leading-snug">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Right-to-Left Grayscale Company Logo Marquee */}
      <CompanyLogoMarquee />

      {/* Section 3: Aesthetic Editorial KPI Band */}
      <section className="py-20 bg-white border-b border-[#EEE9EF] reveal-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-10 border-b border-[#EEE9EF]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
              Platform Snapshot
            </p>
            <p className="text-xs text-[#8A8391]">
              Illustrative counts from the local synthetic prototype dataset
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#EEE9EF]">
            {[
              {
                value: String(state.projects.length).padStart(2, '0'),
                label: 'Industry Briefs',
                detail: 'Structured problems from partner companies ready for student teams.',
              },
              {
                value: String(state.students.length).padStart(2, '0'),
                label: 'Student Profiles',
                detail: 'Engineers mapped by explicit skill proficiency and project goals.',
              },
              {
                value: String(state.faculty.length).padStart(2, '0'),
                label: 'Faculty Advisors',
                detail: 'Academic mentors matched to briefs by domain overlap.',
              },
              {
                value: String(state.teams.length).padStart(2, '0'),
                label: 'Active Cohorts',
                detail: 'Complementary teams tracking milestones through final review.',
              },
            ].map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`py-8 lg:py-10 flex flex-col justify-between gap-4 ${
                  idx === 0
                    ? 'lg:pr-8'
                    : idx === 3
                      ? 'lg:pl-8'
                      : 'lg:px-8'
                } ${idx % 2 === 1 ? 'pl-6 sm:pl-8 lg:pl-8' : 'pr-4 sm:pr-8'}`}
              >
                <div>
                  <p className="font-serif-editorial text-5xl sm:text-6xl lg:text-[68px] leading-none text-[#18151C] tabular-nums">
                    {kpi.value}
                    <span className="text-[#E96BA8]">.</span>
                  </p>
                  <div className="mt-4 h-[2px] w-8 bg-[#F2BDD8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-[#18151C]">
                    {kpi.label}
                  </p>
                  <p className="text-xs text-[#6E6875] mt-1 leading-relaxed">
                    {kpi.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Clean Editorial Project Discovery */}
      <section id="discover-projects" className="py-24 bg-white reveal-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
                Open Industry Briefs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#18151C] mt-3 leading-[1.12]">
                Real problems, scoped for engineering teams
              </h2>
              <p className="text-base text-[#6E6875] mt-3 leading-relaxed">
                Every brief lists its problem context, target skills, team size, duration,
                and intrinsic difficulty before students apply or faculty sign on to mentor.
              </p>
            </div>
            <Link
              to="/student/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18151C] hover:text-[#D94F96] transition-colors shrink-0 border-b border-[#18151C] hover:border-[#D94F96] pb-0.5"
            >
              <span>View all briefs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Clean underline domain tabs + minimal search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#EEE9EF]">
            <div className="flex items-center gap-6 overflow-x-auto">
              {LANDING_DOMAINS.map((domain) => {
                const active = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setSelectedDomain(domain)}
                    className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D94F96] text-[#18151C]'
                        : 'border-transparent text-[#8A8391] hover:text-[#18151C]'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-64 pb-2.5 lg:pb-2">
              <Search className="w-4 h-4 text-[#948D9A] absolute left-0 top-1.5" />
              <input
                id="discover-project-filter"
                name="discover-project-filter"
                type="search"
                aria-label="Filter open industry briefs"
                value={discoverQuery}
                onChange={(e) => setDiscoverQuery(e.target.value)}
                placeholder="Filter by title or skill..."
                className="w-full bg-transparent pl-6 pr-2 py-1 text-sm text-[#18151C] placeholder:text-[#948D9A] focus:outline-none"
              />
            </div>
          </div>

          {/* Clean editorial project ledger (no pill soup, no sparkle icons) */}
          {featuredProjects.length === 0 ? (
            <div className="py-12 text-center border-b border-[#EEE9EF]">
              <p className="text-sm text-[#6E6875]">
                No briefs match “{discoverQuery}” in {selectedDomain}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDiscoverQuery('');
                  setSelectedDomain('All');
                }}
                className="mt-2 text-xs font-semibold text-[#D94F96] hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#EEE9EF] border-b border-[#EEE9EF]">
              {featuredProjects.map((project, idx) => {
                const company = companyMap.get(project.companyId);
                const diff = calculateProjectDifficulty(project, state.students);

                return (
                  <article
                    key={project.id}
                    className="group py-7 grid gap-5 lg:grid-cols-12 lg:items-center transition-colors"
                  >
                    <div className="lg:col-span-6 space-y-2">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6875]">
                        <span className="font-serif-editorial text-lg text-[#D94F96] leading-none">
                          0{idx + 1}
                        </span>
                        <span className="font-medium text-[#18151C]">
                          {company?.name ?? 'Partner Organization'}
                        </span>
                        <span className="text-[#D5CDD8]">/</span>
                        <span>{project.domain}</span>
                      </div>
                      <Link
                        to={`/student/projects/${project.id}`}
                        className="block font-display text-xl sm:text-2xl font-semibold text-[#18151C] group-hover:text-[#D94F96] transition-colors"
                      >
                        {project.title}
                      </Link>
                      <p className="text-sm text-[#6E6875] leading-relaxed max-w-xl">
                        {project.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-4 space-y-2 text-xs text-[#5B5561]">
                      <p className="uppercase tracking-[0.12em] text-[10px] font-semibold text-[#948D9A]">
                        Required Skills
                      </p>
                      <p className="leading-relaxed">
                        {project.requiredSkills.map((r) => r.skillName).join(' · ')}
                      </p>
                      <p className="text-[#6E6875]">
                        {project.durationLabel}
                        <span className="mx-2 text-[#D5CDD8]">·</span>
                        Team of {project.teamSizeMin}–{project.teamSizeMax}
                        <span className="mx-2 text-[#D5CDD8]">·</span>
                        <span className="font-medium text-[#18151C]">
                          {diff.tier} difficulty ({diff.score})
                        </span>
                      </p>
                    </div>

                    <div className="lg:col-span-2 flex lg:justify-end">
                      <Link
                        to={`/student/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18151C] group-hover:text-[#D94F96] transition-colors"
                      >
                        <span>Open brief</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Stacking Scroll-Reveal Explainable Matching */}
      <ExplainableStackSection
        sampleCompat={sampleCompat}
        sampleDifficulty={sampleDifficulty}
      />

      {/* Section 6: How It Works — Plain Editorial Process */}
      <section id="how-it-works" className="py-24 bg-white reveal-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
              Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18151C] mt-3">
              From problem statement to final presentation
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 border-t border-[#EEE9EF] pt-10">
            {[
              {
                step: '01',
                owner: 'Companies',
                title: 'Publish a scoped brief',
                desc: 'Describe the problem, outcomes, and duration. Rule-based extraction suggests editable skill requirements.',
              },
              {
                step: '02',
                owner: 'Students',
                title: 'Assess fit & gaps',
                desc: 'Students compare their skill profile against each requirement and see exact proficiency gaps before applying.',
              },
              {
                step: '03',
                owner: 'Cohorts & Mentors',
                title: 'Form teams & pair advisors',
                desc: 'Build a 3–5 person complementary team and match faculty and company engineers with relevant expertise.',
              },
              {
                step: '04',
                owner: 'All Three Sides',
                title: 'Track milestones together',
                desc: 'Follow progress through requirement analysis, data prep, modeling, testing, and final review.',
              },
            ].map((item) => (
              <div key={item.step} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-[#EEE9EF] pb-2">
                  <span className="font-serif-editorial text-3xl text-[#D94F96]">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#77717D]">
                    {item.owner}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#18151C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6E6875] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Built for All Three Perspectives */}
      <section id="for-users" className="py-24 bg-white border-t border-[#EEE9EF] reveal-section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
              Three Perspectives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18151C] mt-3">
              One platform, three focused workspaces
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            {[
              {
                role: 'student' as DemoRole,
                title: 'For Students',
                summary:
                  'Move past toy assignments by applying to real industry briefs matched to your current skills.',
                points: [
                  'See weighted compatibility separately from project difficulty',
                  'Identify direct matches, gaps, and partial credit clearly',
                  'Join complementary teams covering every required skill',
                ],
                cta: 'Open student workspace',
              },
              {
                role: 'company' as DemoRole,
                title: 'For Companies',
                summary:
                  'Turn backlogged engineering problems into structured student projects without heavy screening overhead.',
                points: [
                  'Draft briefs with rule-based skill extraction you can edit',
                  'Compare applicants by real skill coverage, not keywords alone',
                  'Shortlist, select cohorts, and follow milestone completion',
                ],
                cta: 'Open company workspace',
              },
              {
                role: 'faculty' as DemoRole,
                title: 'For Faculty',
                summary:
                  'Spend mentorship hours on briefs aligned with your research areas and teaching objectives.',
                points: [
                  'Discover challenges ranked by expertise overlap',
                  'Accept or decline mentorship requests in one place',
                  'Track student teams, notes, and milestone readiness',
                ],
                cta: 'Open faculty workspace',
              },
            ].map((block, idx) => (
              <div
                key={block.role}
                className={`flex flex-col justify-between gap-6 ${
                  idx > 0 ? 'lg:border-l lg:border-[#EEE9EF] lg:pl-8' : ''
                }`}
              >
                <div className="space-y-4">
                  <p className="text-xs font-serif-editorial text-2xl text-[#D94F96]">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#18151C]">
                    {block.title}
                  </h3>
                  <p className="text-sm text-[#5B5561] leading-relaxed">
                    {block.summary}
                  </p>
                  <ul className="space-y-2.5 pt-2 text-sm text-[#4C4752]">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 rounded-full bg-[#D94F96] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => enterWorkspace(block.role)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18151C] hover:text-[#D94F96] transition-colors self-start border-b border-[#18151C] hover:border-[#D94F96] pb-0.5 cursor-pointer"
                >
                  <span>{block.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Editorial Centered Testimonial */}
      <EditorialTestimonialSection />

      {/* Section 9: Final Pastel CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 reveal-section">
        <div className="mx-auto max-w-6xl rounded-3xl bg-cta-pastel border border-[#F2D5E4] px-6 py-16 sm:px-14 text-center space-y-5">
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] text-[#18151C] leading-[1.08]">
            Build something that matters.
          </h2>
          <p className="text-base text-[#4C4752] max-w-xl mx-auto">
            Bring students, educators, and engineering teams together around real-world
            problems worth solving.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/login?role=student"
              className="rounded-full bg-[#18151C] hover:bg-[#2E2935] text-white px-7 py-3 text-sm font-medium transition-colors"
            >
              Create Profile
            </Link>
            <Link
              to="/student/projects"
              className="rounded-full bg-white hover:bg-[#FAF8FA] border border-[#EEE9EF] text-[#18151C] px-7 py-3 text-sm font-medium transition-colors"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Section 10: Architectural Footer */}
      <Footer />
    </div>
  );
}
