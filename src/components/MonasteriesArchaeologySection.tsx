import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ARCHAEOLOGY_ARTIFACTS, MONASTERIES } from '../data/heritageData';
import { ARTIFACTS_SI, MONASTERIES_SI } from '../data/translationsSi';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

export function MonasteriesArchaeologySection() {
  const { language, t, typingSoundEnabled } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedMonasteryId, setSelectedMonasteryId] = useState(MONASTERIES[0].id);
  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(ARCHAEOLOGY_ARTIFACTS[0].id);

  const localizedMonasteries = useMemo(
    () =>
      MONASTERIES.map((m) => {
        if (language !== 'si') return m;
        const si = MONASTERIES_SI[m.id];
        return si ? { ...m, ...si } : m;
      }),
    [language]
  );

  const localizedArtifacts = useMemo(
    () =>
      ARCHAEOLOGY_ARTIFACTS.map((a) => {
        if (language !== 'si') return a;
        const si = ARTIFACTS_SI[a.id];
        return si ? { ...a, ...si } : a;
      }),
    [language]
  );

  const activeMonastery =
    localizedMonasteries.find((m) => m.id === selectedMonasteryId) || localizedMonasteries[0];
  const activeArtifact =
    localizedArtifacts.find((a) => a.id === selectedArtifactId) || localizedArtifacts[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.monastery-panel',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.monastery-panel',
            start: 'top 84%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        '.archaeology-panel',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.archaeology-panel',
            start: 'top 84%',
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
      className="bg-[#F4EFE6] dark:bg-[#151210] text-[#1C1917] dark:text-[#FBF9F5] border-t border-stone-200 dark:border-stone-800 transition-colors duration-300"
    >
      {/* Ancient Monasteries (#monasteries) */}
      <section id="monasteries" className="py-20 sm:py-28 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
                {t.monasteries.kicker}
              </p>
              <TypewriterText
                key={`monasteries-h2-${language}`}
                as="h2"
                text={t.monasteries.heading}
                speedMs={24}
                enableSound={typingSoundEnabled}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
              />
              <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
                {t.monasteries.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {localizedMonasteries.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMonasteryId(m.id)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    selectedMonasteryId === m.id
                      ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E]'
                      : 'bg-white dark:bg-white/5 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-white/10 hover:bg-stone-100 dark:hover:bg-white/10'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <div className="monastery-panel grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-xl overflow-hidden bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-white/10 shadow-xs">
            <div className="lg:col-span-5 min-h-[280px] relative bg-stone-900">
              <ResilientImage
                src={activeMonastery.image}
                alt={activeMonastery.name}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                  <span>{activeMonastery.founded}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8C6239] dark:text-[#E6C775] font-medium">
                    {activeMonastery.tradition}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white">
                  {activeMonastery.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                  {activeMonastery.description}
                </p>

                <div className="mt-6 space-y-2.5">
                  <p className="text-xs uppercase tracking-wider text-[#8C6239] dark:text-[#D4AF37] font-semibold">
                    {t.monasteries.highlightsHeading}
                  </p>
                  {activeMonastery.architecturalHighlights.map((hl) => (
                    <p key={hl} className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      • {hl}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-stone-200 dark:border-white/10 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#8C6239] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                    {t.monasteries.legacyHeading}
                  </p>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {activeMonastery.scholarlyLegacy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Archaeology & Stone Mastery (#archaeology) */}
      <section
        id="archaeology"
        className="py-20 sm:py-28 border-t border-stone-200 dark:border-white/10 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
              {t.monasteries.archKicker}
            </p>
            <TypewriterText
              key={`arch-h2-${language}`}
              as="h2"
              text={t.monasteries.archHeading}
              speedMs={24}
              enableSound={typingSoundEnabled}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
            />
            <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {t.monasteries.archDescription}
            </p>
          </div>

          <div className="archaeology-panel grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Artifact Selector Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {localizedArtifacts.map((artifact) => {
                const isSelected = artifact.id === activeArtifact.id;
                return (
                  <button
                    key={artifact.id}
                    type="button"
                    onClick={() => setSelectedArtifactId(artifact.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white dark:bg-[#221D17] border-[#B68D40] shadow-xs'
                        : 'bg-white/60 dark:bg-[#1A1612] border-stone-200 dark:border-white/10 hover:border-stone-300 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>{artifact.period}</span>
                      <span className="font-sinhala text-[#8C6239] dark:text-[#E6C775]">
                        {artifact.sinhalaTerm}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#1C1917] dark:text-white">
                      {artifact.title}
                    </h3>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {artifact.siteFound}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Archaeological Discovery Panel */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-white/10 shadow-xs">
              <div className="aspect-[16/9] bg-stone-900 overflow-hidden">
                <ResilientImage
                  src={activeArtifact.image}
                  alt={activeArtifact.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>{activeArtifact.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArtifact.siteFound}</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-white">
                    {activeArtifact.title}
                  </h3>
                  <p className="font-sinhala text-sm text-[#8C6239] dark:text-[#E6C775] mt-1">
                    {activeArtifact.sinhalaTerm}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                  {activeArtifact.description}
                </p>

                <div className="p-4 rounded-lg bg-[#F4EFE6] dark:bg-white/5 border border-stone-200 dark:border-white/10 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-[#8C6239] dark:text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8C6239] dark:text-[#D4AF37] font-semibold">
                      {t.monasteries.archSignificanceHeading}
                    </p>
                    <p className="mt-1 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {activeArtifact.significance}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

