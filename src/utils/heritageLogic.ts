export type ThemeMode = 'light' | 'dark';

export type SacredCategory =
  | 'All'
  | 'Atamasthana'
  | 'Stupas'
  | 'Monasteries & Baths'
  | 'Rock & Royal';

export type VideoCategory =
  | 'All'
  | 'Aerial Drone Films'
  | 'Sacred Places'
  | 'Ancient Architecture'
  | 'Ancient Kingdoms'
  | 'Buddhist Heritage'
  | 'Ancient Irrigation'
  | 'Historical Documentary'
  | 'Modern Anuradhapura';

export type PhotoCategory =
  | 'All'
  | 'Stupas'
  | 'Temples'
  | 'Sacred Places'
  | 'Ancient Ruins'
  | 'Lakes'
  | 'Sunsets'
  | 'Wildlife'
  | 'Traditional Culture'
  | 'Archaeological Sites'
  | 'Modern Anuradhapura';

export interface SacredPlaceSummary {
  id: string;
  name: string;
  sinhalaName?: string;
  category: Exclude<SacredCategory, 'All'>;
  isAtamasthana: boolean;
  isStupa: boolean;
  era: string;
}

export interface CategorizedItem<C extends string> {
  id: string;
  category: C;
  title: string;
}

export interface NavItemSummary {
  id: string;
  label: string;
}

export interface AutoScrollCheckParams {
  lastInteractionMs: number;
  nowMs: number;
  idleThresholdMs: number;
  prefersReducedMotion: boolean;
  isModalOpen: boolean;
  isPastHeroRegion: boolean;
  hasCompletedIntroScroll: boolean;
}

export interface AudioAutoplayResult {
  isAudible: boolean;
  isMutedFallback: boolean;
  needsUserGesture: boolean;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello Rusiru Thanuja! I visited your Anuradhapura heritage website and would like to contact you about your website development services.';

export function buildWhatsAppUrl(
  phoneInternational = '94707380188',
  message = WHATSAPP_DEFAULT_MESSAGE
): string {
  const digits = phoneInternational.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function resolveNextTheme(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

export function filterNavDirectory<T extends NavItemSummary>(
  items: readonly T[],
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...items];
  return items.filter((item) => item.label.toLowerCase().includes(q));
}

export function filterSacredPlaces<T extends SacredPlaceSummary>(
  places: readonly T[],
  category: SacredCategory,
  searchQuery = ''
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return places.filter((place) => {
    const matchesCategory =
      category === 'All' ||
      (category === 'Atamasthana' && place.isAtamasthana) ||
      (category === 'Stupas' && place.isStupa) ||
      place.category === category;

    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      place.name.toLowerCase().includes(q) ||
      (place.sinhalaName?.toLowerCase().includes(q) ?? false) ||
      place.era.toLowerCase().includes(q)
    );
  });
}

export function filterByCategory<C extends string, T extends CategorizedItem<C>>(
  items: readonly T[],
  category: NoInfer<C> | 'All'
): T[] {
  if (category === 'All') return [...items];
  return items.filter((item) => item.category === category);
}

export function shouldRunAutoScroll({
  lastInteractionMs,
  nowMs,
  idleThresholdMs,
  prefersReducedMotion,
  isModalOpen,
  isPastHeroRegion,
  hasCompletedIntroScroll,
}: AutoScrollCheckParams): boolean {
  if (prefersReducedMotion || isModalOpen || isPastHeroRegion || hasCompletedIntroScroll) {
    return false;
  }
  return nowMs - lastInteractionMs >= idleThresholdMs;
}

export function resolveAudioAutoplayState(
  unmutedPlaySucceeded: boolean
): AudioAutoplayResult {
  if (unmutedPlaySucceeded) {
    return {
      isAudible: true,
      isMutedFallback: false,
      needsUserGesture: false,
    };
  }
  return {
    isAudible: false,
    isMutedFallback: true,
    needsUserGesture: true,
  };
}
