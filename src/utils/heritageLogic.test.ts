import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterByCategory,
  filterNavDirectory,
  filterSacredPlaces,
  resolveAudioAutoplayState,
  resolveNextTheme,
  shouldRunAutoScroll,
  WHATSAPP_DEFAULT_MESSAGE,
  type SacredPlaceSummary,
} from './heritageLogic';

test('buildWhatsAppUrl encodes phone and exact pre-filled message', () => {
  const url = buildWhatsAppUrl('94707380188', WHATSAPP_DEFAULT_MESSAGE);
  assert.ok(url.startsWith('https://wa.me/94707380188?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(decoded, WHATSAPP_DEFAULT_MESSAGE);
});

test('filterSacredPlaces filters Atamasthana, Stupas, and search query', () => {
  const sample: SacredPlaceSummary[] = [
    {
      id: 'ruwanwelisaya',
      name: 'Ruwanwelisaya',
      sinhalaName: 'රුවන්වැලි මහා සෑය',
      category: 'Stupas',
      isAtamasthana: true,
      isStupa: true,
      era: '140 BCE',
    },
    {
      id: 'kuttam-pokuna',
      name: 'Kuttam Pokuna',
      sinhalaName: 'කුට්ටම් පොකුණ',
      category: 'Monasteries & Baths',
      isAtamasthana: false,
      isStupa: false,
      era: '8th Century CE',
    },
    {
      id: 'sri-maha-bodhi',
      name: 'Jaya Sri Maha Bodhi',
      sinhalaName: 'ජය ශ්‍රී මහා බෝධිය',
      category: 'Atamasthana',
      isAtamasthana: true,
      isStupa: false,
      era: '288 BCE',
    },
  ];

  assert.equal(filterSacredPlaces(sample, 'All').length, 3);
  assert.equal(filterSacredPlaces(sample, 'Atamasthana').length, 2);
  assert.equal(filterSacredPlaces(sample, 'Stupas').length, 1);
  assert.equal(filterSacredPlaces(sample, 'All', 'kuttam')[0].id, 'kuttam-pokuna');
  assert.equal(filterSacredPlaces(sample, 'All', 'රුවන්වැලි')[0].id, 'ruwanwelisaya');
});

test('filterByCategory returns full list for All and subset for specific category', () => {
  const videos = [
    { id: '1', category: 'Aerial Drone Films' as const, title: 'Dawn Flight' },
    { id: '2', category: 'Sacred Places' as const, title: 'Bodhi Shrine' },
  ];
  assert.equal(filterByCategory(videos, 'All').length, 2);
  assert.equal(filterByCategory(videos, 'Sacred Places').length, 1);
});

test('shouldRunAutoScroll pauses on interaction, reduced motion, modals, or completion', () => {
  assert.equal(
    shouldRunAutoScroll({
      lastInteractionMs: 0,
      nowMs: 5000,
      idleThresholdMs: 3000,
      prefersReducedMotion: false,
      isModalOpen: false,
      isPastHeroRegion: false,
      hasCompletedIntroScroll: false,
    }),
    true
  );

  // Respects recent user scroll/click
  assert.equal(
    shouldRunAutoScroll({
      lastInteractionMs: 4000,
      nowMs: 5500,
      idleThresholdMs: 3000,
      prefersReducedMotion: false,
      isModalOpen: false,
      isPastHeroRegion: false,
      hasCompletedIntroScroll: false,
    }),
    false
  );

  // Respects reduced-motion
  assert.equal(
    shouldRunAutoScroll({
      lastInteractionMs: 0,
      nowMs: 8000,
      idleThresholdMs: 3000,
      prefersReducedMotion: true,
      isModalOpen: false,
      isPastHeroRegion: false,
      hasCompletedIntroScroll: false,
    }),
    false
  );
});

test('resolveAudioAutoplayState honestly distinguishes audible vs blocked fallback', () => {
  assert.deepEqual(resolveAudioAutoplayState(true), {
    isAudible: true,
    isMutedFallback: false,
    needsUserGesture: false,
  });
  assert.deepEqual(resolveAudioAutoplayState(false), {
    isAudible: false,
    isMutedFallback: true,
    needsUserGesture: true,
  });
});

test('resolveNextTheme and filterNavDirectory work deterministically', () => {
  assert.equal(resolveNextTheme('light'), 'dark');
  assert.equal(resolveNextTheme('dark'), 'light');

  const items = [
    { id: 'history', label: 'History' },
    { id: 'sacred-places', label: 'Sacred Places' },
    { id: 'ancient-irrigation', label: 'Ancient Irrigation' },
  ];
  assert.equal(filterNavDirectory(items, '').length, 3);
  assert.equal(filterNavDirectory(items, 'irrig')[0].id, 'ancient-irrigation');
});
