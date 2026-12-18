import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2, Play, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { VIDEO_ITEMS } from '../data/heritageData';
import { VIDEOS_SI } from '../data/translationsSi';
import { filterByCategory, type VideoCategory } from '../utils/heritageLogic';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Aerial Drone Films',
  'Sacred Places',
  'Ancient Architecture',
  'Ancient Kingdoms',
  'Buddhist Heritage',
  'Ancient Irrigation',
  'Historical Documentary',
  'Modern Anuradhapura',
];

export function VideoGallerySection() {
  const { language, t, typingSoundEnabled } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>('All');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const localizedVideos = useMemo(
    () =>
      VIDEO_ITEMS.map((v) => {
        if (language !== 'si') return v;
        const si = VIDEOS_SI[v.id];
        if (!si) return v;
        return {
          ...v,
          title: si.title,
          description: si.descriptionOrCaption,
          sourceAttribution: si.locationOrAttribution || v.sourceAttribution,
        };
      }),
    [language]
  );

  const visibleVideos = useMemo(
    () => filterByCategory(localizedVideos, selectedCategory),
    [localizedVideos, selectedCategory]
  );

  const activeVideo = useMemo(
    () => (activeVideoId ? localizedVideos.find((v) => v.id === activeVideoId) || null : null),
    [activeVideoId, localizedVideos]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideoId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.video-card-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.video-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const handleRequestFullscreen = () => {
    const el = modalVideoRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {
        // Native controls expose fullscreen button directly
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="video-gallery"
      className="bg-[#F5F0E6] dark:bg-[#151210] text-[#1C1917] dark:text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-200 dark:border-stone-800 scroll-mt-16 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
            {t.videos.kicker}
          </p>
          <TypewriterText
            key={`videos-h2-${language}`}
            as="h2"
            text={t.videos.heading}
            speedMs={24}
            enableSound={typingSoundEnabled}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
          />
          <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            {t.videos.description}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {VIDEO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedCategory === category
                  ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E]'
                  : 'bg-white dark:bg-white/5 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-white/10 hover:bg-stone-100 dark:hover:bg-white/10'
              }`}
            >
              {t.videos.categories[category]}
            </button>
          ))}
        </div>

        {/* Video Cards */}
        <div className="video-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleVideos.map((video) => (
            <article
              key={video.id}
              className="video-card-reveal card-sheen group rounded-xl overflow-hidden bg-white dark:bg-[#1D1915] border border-stone-200 dark:border-white/10 hover:border-[#B68D40] dark:hover:border-[#C89D48]/50 transition-colors flex flex-col justify-between shadow-xs"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveVideoId(video.id)}
                  aria-label={video.title}
                  className="relative w-full aspect-video bg-black overflow-hidden block cursor-pointer"
                >
                  <ResilientImage
                    src={video.posterUrl}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#C89D48]/95 text-[#12100E] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                    <span>{t.videos.categories[video.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#8C6239] dark:text-[#E6C775]">
                      {video.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#1C1917] dark:text-white leading-snug">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
                    {video.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-2 border-t border-stone-200 dark:border-white/10 text-[11px] text-stone-500">
                {video.sourceAttribution}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Click-to-Play Video Modal with Fullscreen Support */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/88"
          onClick={() => setActiveVideoId(null)}
        >
          <div
            className="w-full max-w-4xl rounded-xl overflow-hidden bg-[#181411] text-white border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#E6C775]">
                  {t.videos.categories[activeVideo.category]} · {activeVideo.duration}
                </p>
                <h3 className="font-display text-lg font-semibold">{activeVideo.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRequestFullscreen}
                  aria-label="Fullscreen"
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVideoId(null)}
                  aria-label={t.sacredModal.closeAria}
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="bg-black aspect-video">
              <video
                ref={modalVideoRef}
                src={activeVideo.videoUrl}
                poster={activeVideo.posterUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            <div className="px-5 py-4 text-sm text-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p>{activeVideo.description}</p>
              <span className="text-xs text-stone-500 shrink-0">{activeVideo.sourceAttribution}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

