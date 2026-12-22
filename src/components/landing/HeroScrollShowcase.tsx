import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HERO_PARAGRAPH =
  'One shared workspace connecting real company briefs, verified student skills, and faculty expertise from problem scoping through final delivery.';

const HERO_PARAGRAPH_WORDS = HERO_PARAGRAPH.split(' ');
const INITIAL_READABLE_COUNT = 4;

export function HeroScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const getScrollStart = (offsetPx: number) => () => {
          const el = showcaseRef.current;
          if (!el) return 'top 35%';
          const docTop = el.getBoundingClientRect().top + window.scrollY;
          const triggerY = Math.max(80, Math.round(docTop - offsetPx));
          return `top ${triggerY}px`;
        };

        const words = gsap.utils.toArray<HTMLElement>('.hero-scroll-word');
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { color: '#A8A0B0', opacity: 0.4 },
            {
              color: '#18151C',
              opacity: 1,
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: showcaseRef.current,
                start: getScrollStart(8),
                end: '+=320',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.hero-scroll-word', { color: '#18151C', opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Scroll-reading paragraph */}
      <div ref={showcaseRef} className="mx-auto max-w-2xl">
        <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed font-normal">
          {HERO_PARAGRAPH_WORDS.map((word, idx) => (
            <span key={`${word}-${idx}`}>
              <span
                className={
                  idx < INITIAL_READABLE_COUNT
                    ? 'inline-block text-[#18151C] opacity-100'
                    : 'hero-scroll-word inline-block text-[#A8A0B0] opacity-40'
                }
              >
                {word}
              </span>
              {idx < HERO_PARAGRAPH_WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
