import { useEffect } from 'react';
import { MapPin, X, Film, Compass, CheckCircle2, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { SacredPlace } from '../data/heritageData';
import { ResilientImage } from './ResilientImage';

interface SacredPlaceModalProps {
  place: SacredPlace;
  onClose: () => void;
  onCopyCoordinates?: (coords: string) => void;
}

export function SacredPlaceModal({
  place,
  onClose,
  onCopyCoordinates,
}: SacredPlaceModalProps) {
  const { language, t } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(place.coordinates).catch(() => {});
    }
    onCopyCoordinates?.(place.coordinates);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${place.name} Heritage Dossier`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#FBF9F5] dark:bg-[#161310] text-[#1C1917] dark:text-[#FBF9F5] shadow-2xl border border-stone-200 dark:border-stone-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-80 bg-stone-900">
          <ResilientImage
            src={place.image}
            alt={place.name}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label={t.sacredModal.closeAria}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-300 mb-1.5">
              <span>{t.sacredModal.siteLabel(place.order)}</span>
              <span aria-hidden="true">·</span>
              <span>{place.era}</span>
              {place.isAtamasthana && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#E6C775] font-medium">
                    {t.sacredModal.atamasthanaLabel}
                  </span>
                </>
              )}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold">{place.name}</h3>
            {language === 'en' && (
              <p className="font-sinhala text-sm text-[#E6C775] mt-1">{place.sinhalaName}</p>
            )}
          </div>
        </div>

        {/* Body Details */}
        <div className="p-6 sm:p-8 space-y-8">
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-stone-200 dark:border-stone-800 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8C6239] dark:text-[#D4AF37]" />
                {t.sacredModal.locationLabel}
              </dt>
              <dd className="mt-1 font-medium text-[#1C1917] dark:text-white">{place.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#8C6239] dark:text-[#D4AF37]" />
                {t.sacredModal.coordinatesLabel}
              </dt>
              <dd className="mt-1 flex items-center gap-2 font-mono-tabular text-stone-700 dark:text-stone-300">
                <span>{place.coordinates}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={t.sacredModal.copyAria}
                  className="p-1 rounded hover:bg-stone-200 dark:hover:bg-white/10 text-stone-500 hover:text-[#8C6239] dark:hover:text-[#E6C775] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {t.sacredModal.scaleLabel}
              </dt>
              <dd className="mt-1 font-medium text-[#1C1917] dark:text-white">
                {place.dimensions || place.category}
              </dd>
            </div>
          </dl>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="font-display text-lg font-semibold text-[#1C1917] dark:text-white">
                {t.sacredModal.historicalBg}
              </h4>
              <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                {place.historicalBackground}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-display text-lg font-semibold text-[#1C1917] dark:text-white">
                {t.sacredModal.architectureEng}
              </h4>
              <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                {place.architectureInfo}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-[#F4EFE6] dark:bg-[#1E1A16] border border-stone-200 dark:border-stone-800">
            <h4 className="font-display text-base font-semibold text-[#1C1917] dark:text-white mb-3">
              {t.sacredModal.notableFacts}
            </h4>
            <ul className="space-y-2">
              {place.facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8C6239] dark:text-[#D4AF37] mt-0.5 shrink-0" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-base font-semibold text-[#1C1917] dark:text-white flex items-center gap-2">
                <Film className="w-4 h-4 text-[#8C6239] dark:text-[#D4AF37]" />
                <span>
                  {t.sacredModal.relatedFilmPrefix} {place.relatedVideoTitle}
                </span>
              </h4>
            </div>
            <div className="rounded-lg overflow-hidden bg-black border border-stone-300 dark:border-stone-700 aspect-video">
              <video
                src={place.relatedVideoUrl}
                poster={place.image}
                controls
                playsInline
                preload="none"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
