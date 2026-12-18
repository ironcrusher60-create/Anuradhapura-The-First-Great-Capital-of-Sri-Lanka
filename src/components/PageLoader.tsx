import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PageLoaderProps {
  onComplete: () => void;
  skipImmediately?: boolean;
}

export function PageLoader({ onComplete, skipImmediately = false }: PageLoaderProps) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(
    skipImmediately ? 'done' : 'visible'
  );
  const [progress, setProgress] = useState(skipImmediately ? 100 : 12);

  useEffect(() => {
    if (skipImmediately) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(Math.round(12 + ratio * 88));
      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 940);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1420);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, skipImmediately]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden={phase === 'fading'}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#12100E] text-[#FBF9F5] transition-all duration-500 ${
        phase === 'fading' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="text-center px-6 max-w-md flex flex-col items-center">
        <svg
          viewBox="0 0 80 80"
          aria-hidden="true"
          className="w-14 h-14 mb-5 text-[#D4AF37]"
        >
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
          <path
            d="M22 56 H58 M26 56 C26 39, 34 30, 40 28 C46 30, 54 39, 54 56 M40 16 V28 M36 22 H44"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <p className="font-sinhala text-sm text-[#D4AF37] tracking-wide mb-2">
          {t.loader.subtitle}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl tracking-[0.18em] text-gold-gradient font-semibold">
          {t.loader.title}
        </h2>

        <div className="mt-6 w-56 space-y-2">
          <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D4AF37] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#C7BBAE]">
            <span className="truncate">{t.loader.preparing}</span>
            <span className="font-mono-tabular text-[#E6C775] shrink-0">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
