import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHOTO_GALLERY } from '../data/heritageData';
import { PHOTOS_SI } from '../data/translationsSi';
import { filterByCategory, type PhotoCategory } from '../utils/heritageLogic';
import { ResilientImage } from './ResilientImage';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

const PHOTO_CATEGORIES: PhotoCategory[] = [
  'All',
  'Stupas',
  'Temples',
  'Sacred Places',
  'Ancient Ruins',
  'Lakes',
  'Sunsets',
  'Wildlife',
  'Traditional Culture',
  'Archaeological Sites',
  'Modern Anuradhapura',
];

export function PhotoGallerySection() {
  const { language, t, typingSoundEnabled } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<PhotoCategory>('All');
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const localizedPhotos = useMemo(
    () =>
      PHOTO_GALLERY.map((p) => {
        if (language !== 'si') return p;
        const si = PHOTOS_SI[p.id];
        if (!si) return p;
        return {
          ...p,
          title: si.title,
          caption: si.descriptionOrCaption,
          location: si.locationOrAttribution || p.location,
        };
      }),
    [language]
  );

  const photos = useMemo(
    () => filterByCategory(localizedPhotos, selectedCategory),
    [localizedPhotos, selectedCategory]
  );

  const lightboxPhoto = useMemo(
    () => (lightboxPhotoId ? photos.find((p) => p.id === lightboxPhotoId) || null : null),
    [lightboxPhotoId, photos]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightboxPhoto) return;
      if (e.key === 'Escape') {
        setLightboxPhotoId(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        const idx = photos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx >= 0 && photos.length > 1) {
          setLightboxPhotoId(photos[(idx + 1) % photos.length].id);
          setZoomed(false);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = photos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx >= 0 && photos.length > 1) {
          setLightboxPhotoId(photos[(idx - 1 + photos.length) % photos.length].id);
          setZoomed(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto, photos]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.photo-masonry-card',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.photo-masonry-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxPhoto || photos.length === 0) return;
    const idx = photos.findIndex((p) => p.id === lightboxPhoto.id);
    const nextIdx = (idx + dir + photos.length) % photos.length;
    setLightboxPhotoId(photos[nextIdx].id);
    setZoomed(false);
  };

  return (
    <section
      ref={sectionRef}
      id="photo-gallery"
      className="bg-[#FBF9F5] dark:bg-[#110F0D] text-[#1C1917] dark:text-[#FBF9F5] py-20 sm:py-28 border-t border-stone-200 dark:border-stone-800 scroll-mt-16 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239] dark:text-[#D4AF37] font-semibold mb-2">
            {t.photos.kicker}
          </p>
          <TypewriterText
            key={`photos-h2-${language}`}
            as="h2"
            text={t.photos.heading}
            speedMs={24}
            enableSound={typingSoundEnabled}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-white text-balance"
          />
          <p className="mt-4 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
            {t.photos.description}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PHOTO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedCategory === category
                  ? 'bg-[#1C1917] dark:bg-[#C89D48] text-[#FBF9F5] dark:text-[#12100E]'
                  : 'bg-stone-100 dark:bg-white/5 text-stone-700 dark:text-stone-300 border border-stone-200/60 dark:border-white/10 hover:bg-stone-200 dark:hover:bg-white/10'
              }`}
            >
              {t.photos.categories[category]}
            </button>
          ))}
        </div>

        {/* CSS Masonry Grid */}
        <div className="photo-masonry-grid columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="photo-masonry-card card-sheen break-inside-avoid rounded-xl overflow-hidden bg-white dark:bg-[#1B1714] border border-stone-200 dark:border-stone-800 group shadow-xs"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxPhotoId(photo.id);
                  setZoomed(false);
                }}
                aria-label={photo.title}
                className="relative w-full block overflow-hidden bg-stone-100 dark:bg-stone-900 cursor-zoom-in"
              >
                <ResilientImage
                  src={photo.imageUrl}
                  alt={photo.title}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    photo.aspectClass === 'tall'
                      ? 'aspect-[3/4]'
                      : photo.aspectClass === 'wide'
                        ? 'aspect-[16/10]'
                        : 'aspect-square'
                  }`}
                />
              </button>
              <figcaption className="p-4">
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1">
                  <span>{t.photos.categories[photo.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{photo.location}</span>
                </div>
                <p className="font-display text-base font-semibold text-[#1C1917] dark:text-white">
                  {photo.title}
                </p>
                <p className="mt-1 text-xs font-editorial italic text-stone-600 dark:text-stone-300">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Zoom */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 text-white p-4 sm:p-6"
          onClick={() => {
            setLightboxPhotoId(null);
            setZoomed(false);
          }}
        >
          <div
            className="flex items-center justify-between max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-xs text-[#E6C775]">
                {t.photos.categories[lightboxPhoto.category]} · {lightboxPhoto.location}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold">
                {lightboxPhoto.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="p-2.5 rounded-md bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxPhotoId(null);
                  setZoomed(false);
                }}
                aria-label={t.sacredModal.closeAria}
                className="p-2.5 rounded-md bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => navigateLightbox(-1)}
              aria-label="Previous"
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black text-white cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={lightboxPhoto.imageUrl}
              alt={lightboxPhoto.title}
              referrerPolicy="no-referrer"
              onClick={() => setZoomed((z) => !z)}
              className={`max-h-[74vh] rounded-lg object-contain transition-transform duration-300 cursor-pointer ${
                zoomed ? 'scale-150' : 'scale-100'
              }`}
            />

            <button
              type="button"
              onClick={() => navigateLightbox(1)}
              aria-label="Next"
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black text-white cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <p
            className="text-center text-sm font-editorial italic text-stone-300 max-w-2xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxPhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
}

