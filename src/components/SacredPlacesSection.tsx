import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SACRED_PLACES, type SacredPlace } from '../data/heritageData';
import { SACRED_SI } from '../data/translationsSi';
import { filterSacredPlaces, type SacredCategory } from '../utils/heritageLogic';
import { ResilientImage } from './ResilientImage';
import { SacredPlaceModal } from './SacredPlaceModal';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: SacredCategory[] = [
  'All',
  'Atamasthana',
  'Stupas',
  'Monasteries & Baths',
  'Rock & Royal',
];

interface SacredPlacesSectionProps {
  onNotify?: (message: string) => void;
}

export function SacredPlacesSection({ onNotify }: SacredPlacesSectionProps) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<SacredCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePlaceId, setActivePlaceId] = useState<string | null>(null);

  const localizedPlaces = useMemo(
    () =>
      SACRED_PLACES.map((place) => {
        if (language !== 'si') return place;
        const si = SACRED_SI[place.id];
        return si ? { ...place, ...si } : place;
      }),
    [language]
  );

  const filteredPlaces = useMemo(
    () => filterSacredPlaces(localizedPlaces, selectedCategory, searchQuery),
    [localizedPlaces, selectedCategory, searchQuery]
  );

  const stupasShowcase = useMemo(
    () => localizedPlaces.filter((p) => p.isStupa),
    [localizedPlaces]
  );

  const activePlace: SacredPlace | null = useMemo(
    () => (activePlaceId ? localizedPlaces.find((p) => p.id === activePlaceId) || null : null),
    [activePlaceId, localizedPlaces]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.sacred-reveal-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.sacred-grid',
            start: 'top 86%',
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
      id="sacred-places"
      className="bg-[#F4EFE6] dark:bg-[#151210] text-[#1C1917] dark:text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-200 dark:border-stone-800 transition-colors duration-300 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
              {t.sacred.kicker}
            </p>
            <TypewriterText
              key={`sacred-head-${language}`}
              as="h2"
              text={t.sacred.heading}
              speedMs={24}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
            />
            <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {t.sacred.description}
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="sacred-search" className="sr-only">
              {t.sacred.searchPlaceholder}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="sacred-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.sacred.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white dark:bg-white/5 border border-stone-200 dark:border-white/15 text-sm text-[#1C1917] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#B68D40]"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E]'
                  : 'bg-white dark:bg-white/5 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-white/10 hover:bg-stone-100 dark:hover:bg-white/10'
              }`}
            >
              {t.sacred.categories[category]}
            </button>
          ))}
        </div>

        {/* 16 Sacred Destinations Grid */}
        {filteredPlaces.length === 0 ? (
          <div className="py-16 text-center border border-stone-200 dark:border-white/10 rounded-lg bg-white/70 dark:bg-white/[0.02]">
            <p className="font-display text-lg text-[#1C1917] dark:text-white">
              {t.sacred.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                onNotify?.(t.sacred.showingAllToast);
              }}
              className="mt-4 px-4 py-2 rounded-md bg-[#C89D48] text-[#12100E] text-xs font-semibold cursor-pointer"
            >
              {t.sacred.showAllButton}
            </button>
          </div>
        ) : (
          <div className="sacred-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPlaces.map((place) => (
              <article key={place.id} className="sacred-reveal-card perspective-card group">
                <div className="tilt-card card-sheen h-full flex flex-col justify-between rounded-lg overflow-hidden bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-white/10 hover:border-[#B68D40] dark:hover:border-[#C89D48]/60 shadow-xs transition-colors">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
                      <ResilientImage
                        src={place.image}
                        alt={place.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                        <span className="font-mono-tabular text-[#8C6239] dark:text-[#D4AF37] font-semibold">
                          {String(place.order).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{place.era}</span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-white leading-snug">
                        {place.name}
                      </h3>
                      {language === 'en' && (
                        <p className="font-sinhala text-xs text-[#8C6239] dark:text-[#E6C775]/85 mt-1">
                          {place.sinhalaName}
                        </p>
                      )}

                      <p className="mt-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-2">
                        {place.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-stone-200/80 dark:border-white/10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#8C6239] dark:text-[#C89D48] shrink-0" />
                      <span className="truncate">{place.location}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setActivePlaceId(place.id)}
                      aria-label={`${t.sacred.exploreButton} ${place.name}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#F4EFE6] dark:bg-white/10 hover:bg-[#C89D48] text-[#1C1917] dark:text-white hover:text-[#12100E] text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      <span>{t.sacred.exploreButton}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Dedicated Stupas Architectural Showcase Anchor (#stupas) */}
        <div
          id="stupas"
          className="mt-24 pt-16 border-t border-stone-200 dark:border-white/10 scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
                {t.sacred.stupasKicker}
              </p>
              <TypewriterText
                key={`stupas-head-${language}`}
                as="h3"
                text={t.sacred.stupasHeading}
                speedMs={24}
                className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white"
              />
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md">
              {t.sacred.stupasDescription}
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-white/10 bg-white dark:bg-[#1B1713]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 dark:border-white/10 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <th className="py-3.5 px-4">{t.sacred.tableHeaders.stupa}</th>
                  <th className="py-3.5 px-4">{t.sacred.tableHeaders.era}</th>
                  <th className="py-3.5 px-4">{t.sacred.tableHeaders.dimensions}</th>
                  <th className="py-3.5 px-4">{t.sacred.tableHeaders.location}</th>
                  <th className="py-3.5 px-4 text-right">{t.sacred.tableHeaders.dossier}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-white/10 text-sm">
                {stupasShowcase.map((stupa) => (
                  <tr
                    key={stupa.id}
                    className="hover:bg-stone-50 dark:hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#1C1917] dark:text-white">
                      {stupa.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs text-stone-600 dark:text-stone-300 whitespace-nowrap">
                      {stupa.era}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#8C6239] dark:text-[#E6C775]">
                      {stupa.dimensions || 'Monumental brick core'}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-stone-500 dark:text-stone-400">
                      {stupa.location}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setActivePlaceId(stupa.id)}
                        className="text-xs font-medium text-[#8C6239] dark:text-[#D4AF37] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {t.sacred.openDossier}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {activePlace && (
        <SacredPlaceModal
          place={activePlace}
          onClose={() => setActivePlaceId(null)}
          onCopyCoordinates={(text) =>
            onNotify?.(t.sacred.copiedCoordsToast(activePlace.name, text))
          }
        />
      )}
    </section>
  );
}
