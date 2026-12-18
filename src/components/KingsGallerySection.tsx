import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { Crown, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ANCIENT_KINGS } from '../data/heritageData';
import { KINGS_SI } from '../data/translationsSi';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

export function KingsGallerySection() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const kings = useMemo(
    () =>
      ANCIENT_KINGS.map((k) => {
        if (language !== 'si') return k;
        const si = KINGS_SI[k.id];
        return si ? { ...k, ...si } : k;
      }),
    [language]
  );

  const selectedKing = kings[activeIndex] || kings[0];

  const handleSelectKing = (idx: number) => {
    setActiveIndex(idx);
    if (swiperRef.current && swiperRef.current.activeIndex !== idx) {
      swiperRef.current.slideTo(idx);
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kings-slide-left',
        { x: -32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.kings-slide-right',
        { x: 32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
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
      id="ancient-kings"
      className="bg-[#F5F0E6] dark:bg-[#181411] text-[#1C1917] dark:text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-200 dark:border-stone-800 overflow-hidden transition-colors duration-300 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
            {t.kings.kicker}
          </p>
          <TypewriterText
            key={`kings-head-${language}`}
            as="h2"
            text={t.kings.heading}
            speedMs={24}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
          />
          <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            {t.kings.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Swiper Interactive Kings Carousel */}
          <div className="kings-slide-left lg:col-span-6">
            <Swiper
              modules={[EffectCoverflow, Navigation, Pagination]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              navigation
              pagination={{ clickable: true }}
              coverflowEffect={{
                rotate: 12,
                stretch: 0,
                depth: 120,
                modifier: 1.5,
                slideShadows: false,
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              className="kings-swiper pb-12"
            >
              {kings.map((king, idx) => (
                <SwiperSlide key={king.id} className="!w-72 sm:!w-80">
                  <button
                    type="button"
                    onClick={() => handleSelectKing(idx)}
                    aria-label={king.name}
                    className={`card-sheen w-full text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#191512] text-[#FBF9F5] ${
                      activeIndex === idx
                        ? 'border-[#B68D40] shadow-xl'
                        : 'border-stone-700/60 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[3/4] relative overflow-hidden bg-stone-900">
                      {king.portraitImage ? (
                        <ResilientImage
                          src={king.portraitImage}
                          alt={king.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#2A221A] via-[#1B1612] to-[#120F0C]">
                          <div className="w-24 h-24 rounded-full border border-[#C89D48]/50 flex items-center justify-center mb-5 bg-[#C89D48]/10">
                            <Crown className="w-10 h-10 text-[#D4AF37]" />
                          </div>
                          <p className="font-display text-lg text-[#FBF9F5]">{king.name}</p>
                          <p className="mt-2 text-xs text-[#E6C775]">{king.crestSymbol}</p>
                          <p className="mt-4 text-[11px] text-stone-400 leading-relaxed max-w-[200px]">
                            {king.portraitLabel}
                          </p>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                      />
                      <div className="absolute bottom-3 left-4 right-4">
                        <p className="text-[11px] font-mono-tabular text-[#E6C775]">
                          {king.reignDates}
                        </p>
                        <h3 className="font-display text-base font-semibold text-white">
                          {king.name}
                        </h3>
                      </div>
                    </div>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Sovereign Dossier Panel */}
          <div className="kings-slide-right lg:col-span-6 bg-white dark:bg-[#1E1A16] rounded-xl border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-sm transition-colors duration-300">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
              <span>{selectedKing.dynasty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-[#8C6239] dark:text-[#E6C775] font-medium">
                {selectedKing.reignDates}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white">
              {selectedKing.name}
            </h3>
            <p className="font-editorial italic text-lg text-stone-600 dark:text-stone-300 mt-1">
              {selectedKing.paliTitle}
            </p>
            <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
              {selectedKing.portraitLabel}
            </p>

            <p className="mt-5 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
              {selectedKing.summary}
            </p>

            <div className="mt-6 pt-6 border-t border-stone-200 dark:border-stone-800 space-y-5">
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2.5">
                  {t.kings.achievementsHeading}
                </h4>
                <ul className="space-y-2">
                  {selectedKing.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                    >
                      <Check className="w-4 h-4 text-[#8C6239] dark:text-[#D4AF37] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#14110E] border border-stone-200 dark:border-stone-800">
                  <h4 className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold mb-1.5">
                    {t.kings.constructionsHeading}
                  </h4>
                  <p className="text-sm text-[#1C1917] dark:text-stone-200 leading-relaxed">
                    {selectedKing.constructions.join(' · ')}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#14110E] border border-stone-200 dark:border-stone-800">
                  <h4 className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold mb-1.5">
                    {t.kings.chronicleHeading}
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {selectedKing.historicalEvents}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct King Selector Row */}
            <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-wrap gap-1.5">
              {kings.map((k, idx) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => handleSelectKing(idx)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E]'
                      : 'bg-stone-100 dark:bg-white/10 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-white/20'
                  }`}
                >
                  {k.name.replace('King ', '').replace(' රජතුමා', '').replace(' මහරජතුමා', '')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
