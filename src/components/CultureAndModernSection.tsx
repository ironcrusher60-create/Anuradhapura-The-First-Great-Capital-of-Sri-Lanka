import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Utensils, TreePine, Home, Calendar, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

const MODERN_ICONS = [Home, Utensils, TreePine];

export function CultureAndModernSection() {
  const { language, t, typingSoundEnabled } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [openAccordionId, setOpenAccordionId] = useState<string>('faq-circuit');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.culture-reveal-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.culture-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-[#FBF9F5] dark:bg-[#110F0D] text-[#1C1917] dark:text-[#FBF9F5] border-t border-stone-200 dark:border-stone-800 transition-colors duration-300"
    >
      {/* Ancient Culture & Buddhist Heritage (#culture) */}
      <section id="culture" className="py-20 sm:py-28 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
              {t.culture.kicker}
            </p>
            <TypewriterText
              key={`culture-h2-${language}`}
              as="h2"
              text={t.culture.heading}
              speedMs={24}
              enableSound={typingSoundEnabled}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
            />
            <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {t.culture.description}
            </p>
          </div>

          <div className="culture-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.culture.pillars.map((item) => (
              <article
                key={item.title}
                className="culture-reveal-card card-sheen rounded-xl overflow-hidden bg-white dark:bg-[#1B1714] border border-stone-200 dark:border-stone-800 flex flex-col shadow-xs"
              >
                <div className="aspect-[4/3] bg-stone-100 dark:bg-stone-900 overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2.5 flex-1">
                  <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-xl bg-[#F4EFE6] dark:bg-[#191512] border border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#8C6239] dark:text-[#D4AF37] font-semibold">
                {t.culture.etiquetteTitle}
              </p>
              <p className="mt-1 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {t.culture.etiquetteBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Anuradhapura (#modern-anuradhapura) */}
      <section
        id="modern-anuradhapura"
        className="py-20 sm:py-28 bg-[#F4EFE6] dark:bg-[#161310] border-t border-stone-200 dark:border-stone-800 scroll-mt-16 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
                {t.culture.modernKicker}
              </p>
              <TypewriterText
                key={`modern-h2-${language}`}
                as="h2"
                text={t.culture.modernHeading}
                speedMs={24}
                enableSound={typingSoundEnabled}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
              />
              <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
                {t.culture.modernDescription}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {t.culture.modernFacets.map((facet, idx) => {
              const Icon = MODERN_ICONS[idx] || Home;
              return (
                <article
                  key={facet.title}
                  className="card-sheen rounded-xl overflow-hidden bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-stone-800 flex flex-col shadow-xs"
                >
                  <div className="aspect-[16/10] bg-stone-100 dark:bg-stone-900 overflow-hidden">
                    <ResilientImage
                      src={facet.image}
                      alt={facet.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <div className="flex items-center gap-2 text-[#8C6239] dark:text-[#D4AF37]">
                      <Icon className="w-4 h-4 shrink-0" />
                      <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-white">
                        {facet.title}
                      </h3>
                    </div>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      {facet.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Practical Visitor & Accommodation Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-xl bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-stone-800 mb-14">
            <div>
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#8C6239] dark:text-[#D4AF37]" />
                {t.culture.practical.seasonsLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1C1917] dark:text-stone-200">
                {t.culture.practical.seasonsValue}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#8C6239] dark:text-[#D4AF37]" />
                {t.culture.practical.aroundLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1C1917] dark:text-stone-200">
                {t.culture.practical.aroundValue}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {t.culture.practical.stayLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1C1917] dark:text-stone-200">
                {t.culture.practical.stayValue}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {t.culture.practical.excursionsLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1C1917] dark:text-stone-200">
                {t.culture.practical.excursionsValue}
              </p>
            </div>
          </div>

          {/* Interactive Heritage & Travel FAQ Accordions */}
          <div className="max-w-4xl">
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-white mb-6">
              {t.culture.faqHeading}
            </h3>
            <div className="divide-y divide-stone-200 dark:divide-stone-800 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1D1915] overflow-hidden">
              {t.culture.faqs.map((item) => {
                const isOpen = openAccordionId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordionId(isOpen ? '' : item.id)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-stone-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-[#1C1917] dark:text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C6239] dark:text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

