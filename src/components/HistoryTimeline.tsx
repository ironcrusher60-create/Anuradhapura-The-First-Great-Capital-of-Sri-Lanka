import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { TIMELINE_MILESTONES } from '../data/heritageData';
import { TIMELINE_SI } from '../data/translationsSi';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

export function HistoryTimeline() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [evidenceMode, setEvidenceMode] = useState<'both' | 'mahavamsa' | 'archaeology'>('both');

  const milestones = useMemo(
    () =>
      TIMELINE_MILESTONES.map((item) => {
        if (language !== 'si') return item;
        const si = TIMELINE_SI[item.id];
        return si ? { ...item, ...si } : item;
      }),
    [language]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const counterEls = el.querySelectorAll<HTMLElement>('[data-counter-target]');
      counterEls.forEach((node) => {
        const target = Number(node.dataset.counterTarget || '0');
        const suffix = node.dataset.counterSuffix || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(obj.val).toLocaleString()}${suffix}`;
          },
        });
      });

      gsap.fromTo(
        '.timeline-milestone-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.timeline-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );

      el.querySelectorAll<HTMLElement>('.timeline-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="history"
      className="relative bg-[#FBF9F5] dark:bg-[#110F0D] text-[#1C1917] dark:text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-200 dark:border-stone-800 transition-colors duration-300 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quantitative Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-16 mb-16 border-b border-stone-200 dark:border-stone-800">
          {t.history.metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <div
                data-counter-target={metric.value}
                data-counter-suffix={metric.suffix}
                className="font-display font-mono-tabular text-3xl sm:text-4xl font-bold text-[#8C6239] dark:text-[#E6C775]"
              >
                {metric.value.toLocaleString()}
                {metric.suffix}
              </div>
              <p className="text-sm font-semibold text-[#1C1917] dark:text-white">{metric.label}</p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Section Header + Epistemological Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
              {t.history.kicker}
            </p>
            <TypewriterText
              key={`hist-head-${language}`}
              as="h2"
              text={t.history.heading}
              speedMs={24}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1C1917] dark:text-white text-balance"
            />
            <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {t.history.description}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter historical lens"
            className="inline-flex items-center p-1 bg-stone-100 dark:bg-[#1B1714] border border-stone-200 dark:border-stone-800 rounded-lg self-start shrink-0"
          >
            {t.history.filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEvidenceMode(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  evidenceMode === tab.id
                    ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E] shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Milestones */}
        <div className="timeline-grid relative space-y-10">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[18.5rem] top-2 bottom-2 w-[1px] bg-stone-200 dark:bg-stone-800"
          />

          {milestones.map((item, idx) => (
            <article
              key={item.id}
              className="timeline-milestone-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pb-10 border-b border-stone-200/80 dark:border-stone-800/80 last:border-b-0"
            >
              {/* Date & Era Column */}
              <div className="lg:col-span-3 lg:pr-6">
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                  <span className="font-mono-tabular font-semibold text-[#8C6239] dark:text-[#E6C775]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.eraLabel}</span>
                </div>
                <p className="font-display text-lg font-semibold text-[#1C1917] dark:text-white">
                  {item.dateRange}
                </p>
                <p className="mt-2 text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {t.history.keyFiguresLabel} {item.keyFigures.join(', ')}
                </p>
              </div>

              {/* Narrative Column */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="font-editorial italic text-lg text-stone-600 dark:text-stone-300 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                {(evidenceMode === 'both' || evidenceMode === 'mahavamsa') && (
                  <div className="p-4 rounded-lg bg-[#F4EFE6] dark:bg-[#191512] border border-stone-200/80 dark:border-stone-800">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#8C6239] dark:text-[#E6C775] font-semibold mb-1.5">
                      {t.history.mahavamsaHeading}
                    </p>
                    <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {item.mahavamsaAccount}
                    </p>
                  </div>
                )}

                {(evidenceMode === 'both' || evidenceMode === 'archaeology') && (
                  <div className="p-4 rounded-lg bg-white dark:bg-[#1E1A16] border border-stone-200 dark:border-stone-800">
                    <p className="text-xs uppercase tracking-[0.16em] text-stone-700 dark:text-stone-200 font-semibold mb-1.5">
                      {t.history.archaeologyHeading}
                    </p>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      {item.archaeologicalEvidence}
                    </p>
                  </div>
                )}
              </div>

              {/* Visual Figure Column with Parallax */}
              <figure className="lg:col-span-3">
                <div className="overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 aspect-[4/3]">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="timeline-parallax-img w-full h-[112%] -mt-[6%] object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="mt-2 text-xs font-editorial italic text-stone-500 dark:text-stone-400">
                  {t.history.figPrefix} {idx + 1} — {item.imageCaption}
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
