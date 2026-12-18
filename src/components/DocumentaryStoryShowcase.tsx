import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Film, Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DOCUMENTARY_CHAPTERS } from '../data/documentaryChapters';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

interface DocumentaryStoryShowcaseProps {
  onNavigateSection: (sectionId: string) => void;
}

export function DocumentaryStoryShowcase({
  onNavigateSection,
}: DocumentaryStoryShowcaseProps) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageFrameRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [chapterDone, setChapterDone] = useState(false);

  const activeChapter = DOCUMENTARY_CHAPTERS[activeIndex] || DOCUMENTARY_CHAPTERS[0];

  // Reset completion flag whenever chapter or language changes so image transition & typing stay paired
  useEffect(() => {
    setChapterDone(false);

    if (
      imageFrameRef.current &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.fromTo(
        imageFrameRef.current,
        { opacity: 0.25, scale: 1.07 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.05,
          ease: 'power2.out',
        }
      );
    }
  }, [activeIndex, language]);

  // Auto-advance comfortably after narration finishes typing
  useEffect(() => {
    if (!autoAdvance || !chapterDone) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % DOCUMENTARY_CHAPTERS.length);
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, chapterDone]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.doc-reveal-stage',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const handleNarrationComplete = useCallback(() => {
    setChapterDone(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="documentary-story"
      className="relative bg-[#151210] text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-800/80 overflow-hidden scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-2 flex items-center gap-2">
              <Film className="w-3.5 h-3.5" />
              <span>{t.documentary.kicker}</span>
            </p>
            <TypewriterText
              key={`doc-head-${language}`}
              as="h2"
              text={t.documentary.heading}
              speedMs={26}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white text-balance"
            />
            <p className="mt-4 text-base text-stone-300 leading-relaxed">
              {t.documentary.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoAdvance((prev) => !prev)}
            aria-pressed={autoAdvance}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#C89D48]/45 bg-[#1F1A15] hover:bg-[#2A231C] text-xs font-medium text-[#E6C775] self-start shrink-0 whitespace-nowrap cursor-pointer transition-colors"
          >
            {autoAdvance ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoAdvance ? t.documentary.pauseSequence : t.documentary.playSequence}</span>
          </button>
        </div>

        {/* Synchronized Text + Photo Documentary Stage */}
        <div className="doc-reveal-stage grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Synchronized Photo Frame with Soft Ambient Highlight & Slow Ken Burns */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] rounded-xl overflow-hidden border border-white/15 bg-black shadow-2xl">
              {/* Soft golden ambient highlight aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_68%)] z-0"
              />

              <div ref={imageFrameRef} className="relative w-full h-full z-10 overflow-hidden">
                <ResilientImage
                  key={activeChapter.id}
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover animate-ken-burns"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />

              <div className="absolute bottom-5 left-5 right-5 z-30 space-y-1.5">
                <p className="text-xs font-mono-tabular text-[#E6C775]">
                  {t.documentary.chapterPrefix} {activeChapter.order} ·{' '}
                  {activeChapter.eraBadge[language]}
                </p>
                <p className="text-sm font-editorial italic text-stone-200">
                  {activeChapter.caption[language]}
                </p>
              </div>
            </div>
          </div>

          {/* Synchronized Typewriter Narrative Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-xl bg-[#1D1814] border border-stone-800">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] font-semibold">
                {t.documentary.chapterPrefix} {activeChapter.order} / 06
              </p>

              <TypewriterText
                key={`title-${activeChapter.id}-${language}`}
                as="h3"
                text={activeChapter.title[language]}
                speedMs={34}
                immediate
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white leading-snug"
              />

              <p className="mt-2 font-editorial italic text-lg text-[#E6C775]/90">
                {activeChapter.subtitle[language]}
              </p>

              <div className="my-5 h-[1px] w-16 bg-[#C89D48]/50" />

              <TypewriterText
                key={`body-${activeChapter.id}-${language}`}
                as="p"
                text={activeChapter.narration[language]}
                speedMs={16}
                startDelayMs={260}
                immediate
                onComplete={handleNarrationComplete}
                className="text-sm sm:text-base text-stone-200 leading-relaxed min-h-[7rem]"
              />
            </div>

            <div className="mt-8 pt-6 border-t border-stone-800 space-y-5">
              {/* Chapter Rail Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DOCUMENTARY_CHAPTERS.map((ch, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setAutoAdvance(false);
                        setActiveIndex(idx);
                      }}
                      className={`px-3 py-2 rounded-md text-left text-xs font-medium transition-colors cursor-pointer truncate ${
                        isActive
                          ? 'bg-[#C89D48] text-[#12100E] font-semibold'
                          : 'bg-white/5 text-stone-300 hover:bg-white/10'
                      }`}
                    >
                      <span className="font-mono-tabular mr-1.5 opacity-80">{ch.order}</span>
                      <span>{ch.title[language]}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigateSection(activeChapter.anchorSectionId)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#E6C775] hover:text-white transition-colors cursor-pointer"
              >
                <span>{t.documentary.exploreRelatedSite}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
