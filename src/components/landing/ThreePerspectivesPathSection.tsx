import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PerspectiveStop {
  id: 'student' | 'company' | 'faculty';
  index: string;
  prefix: string;
  subject: string;
  description: string;
  alignClass: string;
  cardTiltClass: string;
}

interface PathGeometry {
  width: number;
  height: number;
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const PERSPECTIVE_STOPS: PerspectiveStop[] = [
  {
    id: 'student',
    index: '01',
    prefix: 'FOR',
    subject: 'STUDENTS',
    description:
      'Apply to real industry briefs matched to your verified skills, spot exact proficiency gaps upfront, and join complementary teams.',
    alignClass: 'md:ml-[37%] lg:ml-[40%] md:w-fit',
    cardTiltClass: '-rotate-1',
  },
  {
    id: 'company',
    index: '02',
    prefix: 'FOR',
    subject: 'COMPANIES',
    description:
      'Turn backlogged engineering challenges into scoped student projects with editable skill extraction and clear applicant coverage.',
    alignClass: 'md:ml-[13%] lg:ml-[18%] md:w-fit',
    cardTiltClass: 'rotate-1',
  },
  {
    id: 'faculty',
    index: '03',
    prefix: 'FOR',
    subject: 'FACULTY',
    description:
      'Discover briefs aligned with your research areas, manage mentorship requests in one place, and track cohort milestone readiness.',
    alignClass: 'md:ml-[37%] lg:ml-[40%] md:w-fit',
    cardTiltClass: '-rotate-1',
  },
];

const VERTICAL_GAP_LEAD = 48;

function splitLetters(word: string, keyPrefix: string) {
  return word.split('').map((char, idx) => (
    <span
      key={`${keyPrefix}-${idx}`}
      className="perspective-letter inline-block will-change-transform"
    >
      {char}
    </span>
  ));
}

export function ThreePerspectivesPathSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathContainerRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gapAnchorRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [pathGeometry, setPathGeometry] = useState<PathGeometry | null>(null);

  const measureAndBuildPath = useCallback(() => {
    const container = pathContainerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const width = Math.round(containerRect.width);
    const height = Math.round(containerRect.height);

    if (width < 20 || height < 20) return;

    const anchors = [0, 1, 2].map((i) => gapAnchorRefs.current[i]);
    if (anchors.some((el) => !el)) return;

    const pts = anchors.map((anchor) => {
      const rect = anchor!.getBoundingClientRect();
      return {
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top + rect.height / 2,
      };
    });

    const startX = width / 2;
    const startY = 14;
    const endX = width / 2;
    const endY = height - 14;

    const [p1, p2, p3] = pts;

    const fmt = (n: number) => n.toFixed(1);

    // Pure single-S cubic Bezier per span (vertical exit -> vertical entry, zero mid-joins or flat shelves)
    const smoothSpan = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      tOut = 0.48,
      tIn = 0.48
    ) => {
      const dy1 = Math.max(VERTICAL_GAP_LEAD, (y2 - y1) * tOut);
      const dy2 = Math.max(VERTICAL_GAP_LEAD, (y2 - y1) * tIn);
      return `C ${fmt(x1)} ${fmt(y1 + dy1)}, ${fmt(x2)} ${fmt(y2 - dy2)}, ${fmt(x2)} ${fmt(y2)}`;
    };

    const d = [
      `M ${fmt(startX)} ${fmt(startY)}`,
      // 1. Top center -> Stop 1 gap
      smoothSpan(startX, startY, p1.x, p1.y, 0.48, 0.48),
      // 2. Stop 1 gap -> Stop 2 gap
      smoothSpan(p1.x, p1.y, p2.x, p2.y, 0.48, 0.48),
      // 3. Stop 2 gap -> Stop 3 gap (longer vertical release clears Stop 2 card smoothly in one pure arc)
      smoothSpan(p2.x, p2.y, p3.x, p3.y, 0.72, 0.56),
      // 4. Stop 3 gap -> Bottom center
      smoothSpan(p3.x, p3.y, endX, endY, 0.48, 0.48),
    ].join(' ');

    setPathGeometry((prev) => {
      if (prev && prev.width === width && prev.height === height && prev.d === d) {
        return prev;
      }
      return { width, height, d, startX, startY, endX, endY };
    });
  }, []);

  useLayoutEffect(() => {
    measureAndBuildPath();

    const container = pathContainerRef.current;
    if (!container) return;

    let rafId = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        measureAndBuildPath();
        ScrollTrigger.refresh();
      });
    });

    observer.observe(container);
    stopRefs.current.forEach((stop) => {
      if (stop) observer.observe(stop);
    });

    let active = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        measureAndBuildPath();
        ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [measureAndBuildPath]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const pathEl = activePathRef.current;
        if (!pathEl || !sectionRef.current || !pathGeometry) return;

        const totalLength = pathEl.getTotalLength();
        if (totalLength <= 0) return;

        gsap.set(pathEl, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 80%',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const stops = gsap.utils.toArray<HTMLElement>('.perspective-stop');
        stops.forEach((stop) => {
          const letters = stop.querySelectorAll<HTMLElement>('.perspective-letter');
          const card = stop.querySelector<HTMLElement>('.perspective-card');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stop,
              start: 'top 78%',
              end: 'top 48%',
              scrub: 0.45,
            },
          });

          if (letters.length > 0) {
            tl.fromTo(
              letters,
              { color: '#EBC6DA', scale: 0.88, y: 6 },
              {
                color: '#D94F96',
                scale: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.04,
                ease: 'power2.out',
              },
              0
            );
          }

          if (card) {
            tl.fromTo(
              card,
              { opacity: 0.35, scale: 0.92 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.65,
                ease: 'power2.out',
              },
              0.1
            );
          }
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const pathEl = activePathRef.current;
        if (pathEl) {
          gsap.set(pathEl, {
            strokeDasharray: 'none',
            strokeDashoffset: 0,
          });
        }
        gsap.set('.perspective-letter', {
          color: '#D94F96',
          scale: 1,
          y: 0,
        });
        gsap.set('.perspective-card', { opacity: 1, scale: 1 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [pathGeometry?.d] }
  );

  return (
    <section
      id="for-users"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#FDFBFC] border-t border-[#EEE9EF] overflow-hidden"
    >
      {/* Centered Header */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center mb-16 sm:mb-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D94F96]">
          THREE PERSPECTIVES
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight uppercase leading-[1.02] text-[#18151C] mt-3">
          ONE PLATFORM,{' '}
          <span className="text-[#D94F96] block sm:inline">THREE WORKSPACES</span>
        </h2>
      </div>

      {/* Winding Path + Alternating Staggered Perspective Stops */}
      <div
        ref={pathContainerRef}
        className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-24 sm:pb-28"
      >
        {pathGeometry && (
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${pathGeometry.width} ${pathGeometry.height}`}
            className="pointer-events-none hidden md:block absolute inset-0 w-full h-full"
          >
            {/* Ghost Path */}
            <path
              d={pathGeometry.d}
              stroke="#F5D0E4"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Active Scroll-Drawn Path */}
            <path
              ref={activePathRef}
              d={pathGeometry.d}
              stroke="#D94F96"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Crisp Circular Endpoint Dots */}
            <circle
              cx={pathGeometry.startX}
              cy={pathGeometry.startY}
              r="7"
              fill="#D94F96"
              stroke="#18151C"
              strokeWidth="3"
            />
            <circle
              cx={pathGeometry.endX}
              cy={pathGeometry.endY}
              r="7"
              fill="#D94F96"
              stroke="#18151C"
              strokeWidth="3"
            />
          </svg>
        )}

        <div className="relative z-10 space-y-32 sm:space-y-44">
          {PERSPECTIVE_STOPS.map((stop, index) => (
            <div
              key={stop.id}
              ref={(el) => {
                stopRefs.current[index] = el;
              }}
              className={`perspective-stop ${stop.alignClass}`}
            >
              {/* Eyebrow positioned cleanly to the right of the vertical path channel */}
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E6875] md:ml-[154px] lg:ml-[180px]">
                {stop.index} · Perspective
              </p>

              {/* Editorial Headline with snug vertical channel between FOR and subject */}
              <h3
                aria-label={`${stop.prefix} ${stop.subject}`}
                className="mt-3 font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-[#D94F96] leading-[1.05] inline-flex items-center gap-4 sm:gap-6"
              >
                <span aria-hidden="true" className="inline-flex items-center shrink-0">
                  {splitLetters(stop.prefix, `${stop.id}-prefix`)}
                </span>
                <span
                  ref={(el) => {
                    gapAnchorRefs.current[index] = el;
                  }}
                  className="inline-block w-4 sm:w-5 h-6 shrink-0"
                  aria-hidden="true"
                />
                <span aria-hidden="true" className="inline-flex items-center shrink-0">
                  {splitLetters(stop.subject, `${stop.id}-subject`)}
                </span>
              </h3>

              {/* Concise tilted white callout card anchored cleanly underneath the second word */}
              <div
                className={`perspective-card ${stop.cardTiltClass} mt-5 sm:mt-6 md:ml-[154px] lg:ml-[180px] rounded-2xl bg-white border border-[#E6DFEA] px-5 py-4 shadow-[0_14px_34px_-12px_rgba(24,21,28,0.14)] max-w-sm md:w-[320px] lg:w-[380px]`}
              >
                <p className="text-sm text-[#4C4752] leading-relaxed">
                  {stop.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
