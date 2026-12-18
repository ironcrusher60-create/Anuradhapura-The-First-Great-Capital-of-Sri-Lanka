import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import { BubbleCanvas } from './components/BubbleCanvas';
import { CreatorAndContactSection, WhatsAppFloat } from './components/CreatorAndContactSection';
import { CultureAndModernSection } from './components/CultureAndModernSection';
import { CustomCursor } from './components/CustomCursor';
import { DocumentaryStoryShowcase } from './components/DocumentaryStoryShowcase';
import { HeroSection } from './components/HeroSection';
import { HistoryTimeline } from './components/HistoryTimeline';
import { IrrigationSection } from './components/IrrigationSection';
import { KingsGallerySection } from './components/KingsGallerySection';
import { LiveToast, type NotificationItem } from './components/LiveToast';
import { MonasteriesArchaeologySection } from './components/MonasteriesArchaeologySection';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { SacredPlacesSection } from './components/SacredPlacesSection';
import { VideoGallerySection } from './components/VideoGallerySection';
import { BackgroundMusicProvider } from './context/BackgroundMusicContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import {
  resolveNextTheme,
  shouldRunAutoScroll,
  type ThemeMode,
} from './utils/heritageLogic';

const THEME_STORAGE_KEY = 'anuradhapura-heritage-theme';

interface AppShellProps {
  notification: NotificationItem | null;
  onDismissNotification: () => void;
  onNotify: (message: string) => void;
}

function AppShell({ notification, onDismissNotification, onNotify }: AppShellProps) {
  const { t, typingSoundEnabled, toggleTypingSound } = useLanguage();

  const autostartSkip =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [loaderFinished, setLoaderFinished] = useState(autostartSkip);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const lastInteractionRef = useRef<number>(Date.now());
  const autoScrollCompletedRef = useRef<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = resolveNextTheme(prev);
      onNotify(next === 'dark' ? t.toasts.darkMode : t.toasts.lightMode);
      return next;
    });
  }, [onNotify, t.toasts.darkMode, t.toasts.lightMode]);

  const navigateToSection = useCallback((sectionId: string) => {
    lastInteractionRef.current = Date.now();
    autoScrollCompletedRef.current = true;

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Automatic downward cinematic scrolling from Hero toward Documentary / History
  useEffect(() => {
    if (!loaderFinished || autostartSkip) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    lastInteractionRef.current = Date.now();

    const markUserInteraction = () => {
      lastInteractionRef.current = Date.now();
    };

    window.addEventListener('wheel', markUserInteraction, { passive: true });
    window.addEventListener('touchstart', markUserInteraction, { passive: true });
    window.addEventListener('touchmove', markUserInteraction, { passive: true });
    window.addEventListener('pointerdown', markUserInteraction, { passive: true });
    window.addEventListener('keydown', markUserInteraction, { passive: true });

    let rafId = 0;

    const step = () => {
      const heroEl = document.getElementById('home');
      const nextEl =
        document.getElementById('documentary-story') || document.getElementById('history');
      const targetY = nextEl ? nextEl.offsetTop - 40 : window.innerHeight * 0.92;
      const isModalOpen = Boolean(document.querySelector('[role="dialog"]'));
      const isPastHeroRegion = window.scrollY >= targetY;

      if (isPastHeroRegion) {
        autoScrollCompletedRef.current = true;
      }

      const canScroll = shouldRunAutoScroll({
        lastInteractionMs: lastInteractionRef.current,
        nowMs: Date.now(),
        idleThresholdMs: 3600,
        prefersReducedMotion: reducedMotion,
        isModalOpen,
        isPastHeroRegion: !heroEl || isPastHeroRegion,
        hasCompletedIntroScroll: autoScrollCompletedRef.current,
      });

      if (canScroll) {
        window.scrollBy({ top: 0.75, behavior: 'auto' });
      }

      if (!autoScrollCompletedRef.current) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', markUserInteraction);
      window.removeEventListener('touchstart', markUserInteraction);
      window.removeEventListener('touchmove', markUserInteraction);
      window.removeEventListener('pointerdown', markUserInteraction);
      window.removeEventListener('keydown', markUserInteraction);
    };
  }, [loaderFinished, autostartSkip]);

  return (
    <div className="relative min-h-screen bg-[#FBF9F5] dark:bg-[#110F0D] text-[#1C1917] dark:text-[#FBF9F5] overflow-x-hidden transition-colors duration-300">
      <PageLoader
        skipImmediately={autostartSkip}
        onComplete={() => setLoaderFinished(true)}
      />

      <CustomCursor />

      {/* Non-blocking 3D glass bubbles & golden dust particles */}
      <BubbleCanvas />

      <Navbar
        onNavigateSection={navigateToSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection
          loaderFinished={loaderFinished}
          onExploreClick={() => navigateToSection('sacred-places')}
          onDiscoverClick={() => navigateToSection('documentary-story')}
        />

        <DocumentaryStoryShowcase onNavigateSection={navigateToSection} />

        <div>
          <HistoryTimeline />

          <SacredPlacesSection onNotify={onNotify} />

          <KingsGallerySection />

          <IrrigationSection />

          <MonasteriesArchaeologySection />

          <CultureAndModernSection />

          <VideoGallerySection />

          <PhotoGallerySection />

          <CreatorAndContactSection onNotify={onNotify} />
        </div>
      </main>

      {/* Bottom-left compact utility dock: Theme Switch + Keyboard Typing Sound Toggle */}
      <div className="fixed bottom-4 sm:bottom-5 left-4 sm:left-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1C1917]/90 dark:bg-[#FBF9F5]/90 text-[#FBF9F5] dark:text-[#12100E] border border-white/15 dark:border-stone-300 shadow-lg flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        <button
          type="button"
          data-testid="typing-sound-toggle"
          aria-pressed={typingSoundEnabled}
          onClick={toggleTypingSound}
          aria-label={
            typingSoundEnabled ? t.nav.typingSoundOn : t.nav.typingSoundOff
          }
          title={typingSoundEnabled ? t.nav.typingSoundOn : t.nav.typingSoundOff}
          className="h-10 sm:h-11 px-3 sm:px-3.5 rounded-full bg-[#1C1917]/90 dark:bg-[#FBF9F5]/90 text-[#FBF9F5] dark:text-[#12100E] border border-white/15 dark:border-stone-300 shadow-lg flex items-center gap-2 text-xs font-medium hover:scale-105 transition-transform cursor-pointer whitespace-nowrap"
        >
          {typingSoundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#D4AF37] dark:text-[#8C6239]" />
          ) : (
            <VolumeX className="w-4 h-4 text-stone-400" />
          )}
          <span className="hidden sm:inline">
            {typingSoundEnabled ? t.nav.typingSoundOn : t.nav.typingSoundOff}
          </span>
        </button>
      </div>

      <LiveToast notification={notification} onDismiss={onDismissNotification} />

      <div className="fixed bottom-4 sm:bottom-5 right-4 sm:right-5 z-40 flex flex-col items-end gap-2.5 pointer-events-none">
        <WhatsAppFloat />
        <BackgroundMusicPlayer />
      </div>
    </div>
  );
}

export default function App() {
  const [notification, setNotification] = useState<NotificationItem | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const triggerNotify = useCallback((message: string) => {
    setNotification({ id: Date.now(), message });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setNotification(null);
    }, 3600);
  }, []);

  return (
    <LanguageProvider onNotify={triggerNotify}>
      <BackgroundMusicProvider>
        <AppShell
          notification={notification}
          onDismissNotification={() => setNotification(null)}
          onNotify={triggerNotify}
        />
      </BackgroundMusicProvider>
    </LanguageProvider>
  );
}

