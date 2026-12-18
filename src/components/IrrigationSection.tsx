import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESERVOIRS } from '../data/heritageData';
import { RESERVOIRS_SI } from '../data/translationsSi';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

export function IrrigationSection() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activePart, setActivePart] = useState('bisokotuwa');

  const reservoirs = useMemo(
    () =>
      RESERVOIRS.map((tank) => {
        if (language !== 'si') return tank;
        const si = RESERVOIRS_SI[tank.id];
        return si ? { ...tank, ...si } : tank;
      }),
    [language]
  );

  const selectedPart =
    t.irrigation.parts.find((c) => c.id === activePart) || t.irrigation.parts[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reservoir-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.reservoir-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ancient-irrigation"
      className="bg-[#FBF9F5] dark:bg-[#110F0D] text-[#1C1917] dark:text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-200 dark:border-stone-800 transition-colors duration-300 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
            {t.irrigation.kicker}
          </p>
          <TypewriterText
            key={`irrig-head-${language}`}
            as="h2"
            text={t.irrigation.heading}
            speedMs={24}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
          />
          <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            {t.irrigation.description}
          </p>
        </div>

        {/* 4 Great Reservoirs Grid */}
        <div className="reservoir-grid grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {reservoirs.map((tank) => (
            <article
              key={tank.id}
              className="reservoir-card card-sheen rounded-xl overflow-hidden bg-white dark:bg-[#1B1714] border border-stone-200 dark:border-stone-800 flex flex-col shadow-xs"
            >
              <div className="aspect-[16/9] bg-stone-100 dark:bg-stone-900 overflow-hidden relative">
                <ResilientImage
                  src={tank.image}
                  alt={tank.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                    <span>{tank.era}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tank.builder}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#8C6239] dark:text-[#E6C775]">
                      {tank.surfaceArea}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                    {tank.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {tank.engineeringSummary}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-1">
                  <p className="font-semibold text-[#1C1917] dark:text-stone-200 flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#8C6239] dark:text-[#D4AF37]" />
                    <span>{tank.capacityNote}</span>
                  </p>
                  <p>{tank.waterManagementRole}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Hydraulic Engineering Cross-Section Diagram */}
        <div className="rounded-xl bg-[#161310] text-[#FBF9F5] border border-stone-800 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D4AF37] mb-3">
                <Layers className="w-4 h-4" />
                <span>{t.irrigation.schematicKicker}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-6">
                {t.irrigation.schematicHeading}
              </h3>

              <div className="rounded-lg bg-[#0E0C0A] border border-white/10 p-4 overflow-hidden">
                <svg
                  viewBox="0 0 720 260"
                  role="img"
                  aria-label={t.irrigation.schematicHeading}
                  className="w-full h-auto"
                >
                  <rect x="20" y="75" width="235" height="140" fill="#1E3A5F" opacity="0.85" />
                  <path
                    d="M20 75 Q80 70 140 75 T255 75"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    fill="none"
                  />
                  <text x="45" y="135" fill="#BFDBFE" fontSize="13">
                    {t.irrigation.svgLabels.reservoirWater}
                  </text>

                  <path
                    d="M205 215 L290 60 L306 60 L224 215 Z"
                    fill={activePart === 'bund' ? '#D4AF37' : '#78716C'}
                    opacity="0.9"
                  />

                  <polygon
                    points="224,215 306,60 400,60 500,215"
                    fill={activePart === 'bund' ? '#9A6B2F' : '#44403C'}
                    stroke="#A8A29E"
                    strokeWidth="1.5"
                  />
                  <text x="315" y="110" fill="#F5F5F4" fontSize="12" fontWeight="600">
                    {t.irrigation.svgLabels.clayBund}
                  </text>

                  <rect
                    x="328"
                    y="62"
                    width="38"
                    height="148"
                    fill={activePart === 'bisokotuwa' ? '#2563EB' : '#1C1917'}
                    stroke="#D4AF37"
                    strokeWidth="2"
                  />
                  <text x="312" y="46" fill="#E6C775" fontSize="12" fontWeight="600">
                    {t.irrigation.svgLabels.bisokotuwa}
                  </text>

                  <rect
                    x="220"
                    y="192"
                    width="300"
                    height="18"
                    fill={activePart === 'bisokotuwa' ? '#3B82F6' : '#292524'}
                    stroke="#78716C"
                  />

                  <rect
                    x="500"
                    y="194"
                    width="200"
                    height="21"
                    fill={activePart === 'yoda-ela' ? '#38BDF8' : '#1D4ED8'}
                    opacity="0.85"
                  />
                  <text x="530" y="182" fill="#BAE6FD" fontSize="12" fontWeight="600">
                    {t.irrigation.svgLabels.outflowCanal}
                  </text>

                  <rect x="20" y="215" width="680" height="25" fill="#292524" />
                </svg>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap gap-2">
                {t.irrigation.parts.map((comp) => (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => setActivePart(comp.id)}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      activePart === comp.id
                        ? 'bg-[#C89D48] text-[#12100E]'
                        : 'bg-white/10 text-stone-300 hover:bg-white/15'
                    }`}
                  >
                    {comp.buttonLabel}
                  </button>
                ))}
              </div>

              <div className="p-5 rounded-lg bg-white/5 border border-white/10 space-y-2.5">
                <h4 className="font-display text-lg font-semibold text-[#E6C775]">
                  {selectedPart.title}
                </h4>
                <p className="text-sm text-stone-300 leading-relaxed">{selectedPart.summary}</p>
              </div>

              <p className="text-xs text-stone-400 leading-relaxed">
                {t.irrigation.schematicNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
