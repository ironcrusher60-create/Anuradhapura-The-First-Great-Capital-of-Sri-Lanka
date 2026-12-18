import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { HERO_MEDIA } from '../data/heritageData';
import { resolveAudioAutoplayState } from '../utils/heritageLogic';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreClick: () => void;
  onDiscoverClick: () => void;
  loaderFinished: boolean;
}

const HERO_ENGLISH_CHARS = 'ANURADHAPURA'.split('');

export function HeroSection({
  onExploreClick,
  onDiscoverClick,
  loaderFinished,
}: HeroSectionProps) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoLayerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const titleGroupRef = useRef<HTMLDivElement | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Keep the fullscreen Hero aerial video playing seamlessly while muted so it never
  // overlaps or duplicates the persistent global YouTube background music player.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError) return;

    video.muted = true;
    video.defaultMuted = true;
    resolveAudioAutoplayState(false);
    if (!reducedMotion) {
      video.play().catch(() => {
        // Headless or strict autoplay restriction
      });
    }
  }, [videoError, reducedMotion]);

  // GSAP Split-Text character reveal + Multi-layer Hero ScrollTrigger parallax
  useEffect(() => {
    if (!loaderFinished || !sectionRef.current || !titleGroupRef.current) return;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (language === 'en') {
        gsap.fromTo(
          '.hero-char',
          { y: 26, opacity: 0, rotateX: -28 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.72,
            stagger: 0.04,
            ease: 'power3.out',
          }
        );
      }

      gsap.fromTo(
        '.hero-stagger',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          delay: 0.12,
          ease: 'power3.out',
        }
      );

      if (videoLayerRef.current) {
        gsap.to(videoLayerRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.to(titleGroupRef.current, {
        yPercent: -12,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loaderFinished, reducedMotion, language]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#12100E] text-[#FBF9F5]"
    >
      {/* Fullscreen HTML5 aerial Anuradhapura drone video with poster layer & smooth fade-in */}
      <div ref={videoLayerRef} className="absolute inset-0 z-0 will-change-transform">
        <img
          src={HERO_MEDIA.poster}
          alt="Aerial sunrise over Anuradhapura Sacred City, Ruwanwelisaya, Jetavanaramaya, and Tissa Wewa"
          className={`absolute inset-0 w-full h-full object-cover ${
            videoError && !reducedMotion ? 'animate-ken-burns' : ''
          }`}
        />
        {!videoError && (
          <video
            ref={videoRef}
            data-testid="hero-video"
            autoPlay={!reducedMotion}
            loop
            muted
            playsInline
            preload="auto"
            poster={HERO_MEDIA.poster}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className={`relative w-full h-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src={HERO_MEDIA.videoMp4} type="video/mp4" />
            <source src={HERO_MEDIA.videoWebmFallback} type="video/webm" />
          </video>
        )}
      </div>

      {/* Measured dark contrast scrim + subtle warm cinematic vignette ensuring >4.5:1 legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/48 to-[#12100E]/92"
      />

      {/* Centered Editorial Hero Content */}
      <div
        ref={titleGroupRef}
        className="relative z-30 max-w-4xl mx-auto px-5 sm:px-6 py-24 text-center flex flex-col items-center will-change-transform"
      >
        <p className="hero-stagger text-xs sm:text-sm text-[#E6C775] tracking-[0.08em] mb-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className={language === 'si' ? 'font-sinhala font-medium' : 'uppercase tracking-[0.18em] font-medium'}>
            {t.hero.welcomePrimary}
          </span>
          <span aria-hidden="true" className="text-[#D4AF37]/70">·</span>
          <span className={language === 'si' ? 'uppercase tracking-[0.16em] text-stone-200/90' : 'font-sinhala text-stone-200/95'}>
            {t.hero.welcomeSecondary}
          </span>
        </p>

        {language === 'en' ? (
          <h1
            aria-label={t.hero.title}
            className="font-display text-3xl sm:text-5xl lg:text-7xl font-bold tracking-[0.07em] sm:tracking-[0.12em] text-white text-balance drop-shadow-sm"
          >
            {HERO_ENGLISH_CHARS.map((char, idx) => (
              <span key={`${char}-${idx}`} aria-hidden="true" className="hero-char inline-block">
                {char}
              </span>
            ))}
          </h1>
        ) : (
          <TypewriterText
            key="hero-title-si"
            as="h1"
            text={t.hero.title}
            speedMs={52}
            ready={loaderFinished}
            immediate
            className="font-sinhala text-4xl sm:text-6xl lg:text-7xl font-bold text-white text-balance drop-shadow-sm"
          />
        )}

        <p className="hero-stagger mt-4 text-xs sm:text-base lg:text-lg tracking-[0.14em] sm:tracking-[0.2em] uppercase text-stone-100 font-medium">
          {t.hero.subtitle}
        </p>
        <p className="hero-stagger mt-1.5 text-xs sm:text-sm lg:text-base text-[#E6C775]/95 tracking-wide font-sinhala">
          {t.hero.subtitleSecondary}
        </p>

        <div className="hero-stagger my-5 h-[1px] w-28 bg-[#D4AF37]/75" />

        {/* Synchronized Bilingual Typing Motto with Blinking Cursor */}
        <blockquote className="hero-stagger font-editorial italic text-lg sm:text-2xl lg:text-3xl text-stone-100/95 max-w-2xl min-h-[2.5rem] flex items-center justify-center">
          <span>&ldquo;</span>
          <TypewriterText
            key={`hero-motto-${language}`}
            as="span"
            text={t.hero.motto}
            speedMs={30}
            startDelayMs={language === 'si' ? 620 : 120}
            ready={loaderFinished}
            immediate
          />
          <span>&rdquo;</span>
        </blockquote>

        <div className="hero-stagger mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreClick}
            className="card-sheen px-6 sm:px-7 py-3.5 rounded-md bg-[#C89D48] text-[#12100E] font-semibold text-xs sm:text-sm tracking-wider whitespace-nowrap shrink-0 hover:bg-[#DFB764] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-lg"
          >
            {t.hero.exploreCta}
          </button>

          <button
            type="button"
            onClick={onDiscoverClick}
            className="px-6 sm:px-7 py-3.5 rounded-md border border-white/45 bg-black/35 text-white font-medium text-xs sm:text-sm tracking-wider whitespace-nowrap shrink-0 hover:bg-white/15 hover:border-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            {t.hero.discoverCta}
          </button>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <button
        type="button"
        onClick={onDiscoverClick}
        aria-label={t.hero.scrollPrompt}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-stone-200/85 hover:text-white transition-colors cursor-pointer"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase whitespace-nowrap">
          {t.hero.scrollPrompt}
        </span>
        <span className="w-6 h-10 rounded-full border border-white/45 flex items-start justify-center p-1.5">
          <span className="w-1.5 h-2 rounded-full bg-[#D4AF37] animate-scroll-drop" />
        </span>
      </button>
    </section>
  );
}
