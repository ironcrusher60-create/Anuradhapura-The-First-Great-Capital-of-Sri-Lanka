export const YOUTUBE_VIDEO_ID = 'XQkvG0W8xEs';
export const YOUTUBE_WATCH_URL = 'https://youtu.be/XQkvG0W8xEs';

export type MusicPlaybackStatus =
  | 'loading'
  | 'playing'
  | 'paused'
  | 'blocked'
  | 'muted'
  | 'interrupted'
  | 'unavailable';

export type MusicUnavailableReason =
  | 'embed_disabled'
  | 'not_found'
  | 'network'
  | 'player_error'
  | null;

export interface MusicStatusInput {
  isLoading?: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  autoplayBlocked: boolean;
  wasInterrupted: boolean;
  unavailableReason?: MusicUnavailableReason;
}

export function resolveMusicStatus({
  isLoading = false,
  isPlaying,
  isMuted,
  autoplayBlocked,
  wasInterrupted,
  unavailableReason = null,
}: MusicStatusInput): MusicPlaybackStatus {
  if (unavailableReason) return 'unavailable';
  if (autoplayBlocked) return 'blocked';
  if (isMuted) return 'muted';
  if (wasInterrupted) return 'interrupted';
  if (isPlaying) return 'playing';
  if (isLoading) return 'loading';
  return 'paused';
}

export function mapYouTubeErrorCodeToReason(code: number): MusicUnavailableReason {
  if (code === 101 || code === 150 || code === 153) {
    return 'embed_disabled';
  }
  if (code === 100) {
    return 'not_found';
  }
  return 'player_error';
}

export function parseYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return id || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.indexOf('embed');
      if (embedIdx !== -1 && parts[embedIdx + 1]) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function clampMusicVolume(raw: number): number {
  if (!Number.isFinite(raw)) return 0.42;
  return Math.min(1, Math.max(0, Math.round(raw * 100) / 100));
}

export function toYouTubeVolumePercent(volume01: number): number {
  return Math.round(clampMusicVolume(volume01) * 100);
}

export function parseStoredVolume(raw: string | null | undefined, fallback = 0.42): number {
  if (!raw) return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? clampMusicVolume(parsed) : fallback;
}

export function computeEffectiveTypingGainScale(bgmIsAudible: boolean): number {
  // Keep typing keystrokes gently quieter when background music is active
  return bgmIsAudible ? 0.52 : 0.92;
}
