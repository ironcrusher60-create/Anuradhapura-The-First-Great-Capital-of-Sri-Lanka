export type LanguageCode = 'en' | 'si';

export function normalizeLanguage(raw: string | null | undefined): LanguageCode {
  return raw === 'si' ? 'si' : 'en';
}

export function resolveTypingSoundPreference(raw: string | null | undefined): boolean {
  // Default enabled so keyboard typing sound accompanies text once user gesture permits
  return raw !== 'off';
}

/**
 * Segments text into complete Unicode grapheme clusters so multi-codepoint Sinhala
 * ligatures (e.g., ශ්‍රී, ප්‍ර, ක්‍ර) and diacritics never split mid-typewriter step.
 */
export function segmentGraphemes(text: string): string[] {
  if (!text) return [];

  let rawSegments: string[];
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    rawSegments = Array.from(segmenter.segment(text), (entry) => entry.segment);
  } else {
    const matches = text.match(/(\P{M}\p{M}*(\u200D\P{M}\p{M}*)*)/gu);
    rawSegments = matches ? matches : Array.from(text);
  }

  // Merge Indic/Sinhala ZWJ conjuncts (e.g., ශ + ් + ZWJ + රී -> ශ්‍රී)
  const merged: string[] = [];
  for (let i = 0; i < rawSegments.length; i += 1) {
    let cluster = rawSegments[i];
    while (cluster.endsWith('\u200D') && i + 1 < rawSegments.length) {
      i += 1;
      cluster += rawSegments[i];
    }
    merged.push(cluster);
  }

  return merged;
}

/**
 * Computes realistic delay in milliseconds before the next grapheme renders,
 * adding subtle organic variance and natural editorial pauses at punctuation.
 */
export function computeNextCharDelayMs(
  grapheme: string,
  baseSpeedMs: number,
  randomFactor = 0.5
): number {
  const safeBase = Math.max(8, baseSpeedMs);
  const clampedRandom = Math.min(1, Math.max(0, randomFactor));
  const jitter = (clampedRandom - 0.5) * 0.34 * safeBase;

  if (/[.!?।]/.test(grapheme)) {
    return Math.round(safeBase * 6.5 + jitter);
  }
  if (/[,;:—–]/.test(grapheme)) {
    return Math.round(safeBase * 3.2 + jitter);
  }
  if (/\s/.test(grapheme)) {
    return Math.round(safeBase * 0.8 + jitter);
  }

  return Math.max(8, Math.round(safeBase + jitter));
}

export interface KeystrokeAcousticParams {
  pitchHz: number;
  filterHz: number;
  gain: number;
  durationSec: number;
}

/**
 * Generates deterministic acoustic variations so soft mechanical typing clicks
 * feel natural and varied rather than robotic.
 */
export function computeKeystrokeAcoustics(
  grapheme: string,
  stepIndex: number
): KeystrokeAcousticParams | null {
  if (!grapheme) return null;

  const variation = Math.sin(stepIndex * 1.93) * 0.5 + 0.5; // 0..1 deterministic wave

  if (/\s/.test(grapheme)) {
    return {
      pitchHz: 118 + variation * 18,
      filterHz: 620 + variation * 110,
      gain: 0.022,
      durationSec: 0.024,
    };
  }

  if (/[.!?]/.test(grapheme)) {
    return {
      pitchHz: 145 + variation * 24,
      filterHz: 1180 + variation * 220,
      gain: 0.036,
      durationSec: 0.03,
    };
  }

  return {
    pitchHz: 195 + variation * 42,
    filterHz: 1480 + variation * 460,
    gain: 0.028 + variation * 0.008,
    durationSec: 0.022,
  };
}
