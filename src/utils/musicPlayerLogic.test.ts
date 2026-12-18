import test from 'node:test';
import assert from 'node:assert/strict';
import {
  YOUTUBE_VIDEO_ID,
  YOUTUBE_WATCH_URL,
  clampMusicVolume,
  computeEffectiveTypingGainScale,
  mapYouTubeErrorCodeToReason,
  parseStoredVolume,
  parseYouTubeVideoId,
  resolveMusicStatus,
  toYouTubeVolumePercent,
} from './musicPlayerLogic';

test('parseYouTubeVideoId extracts exact video ID from youtu.be and youtube.com URLs', () => {
  assert.equal(parseYouTubeVideoId(YOUTUBE_WATCH_URL), YOUTUBE_VIDEO_ID);
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/watch?v=XQkvG0W8xEs&t=12s'), 'XQkvG0W8xEs');
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/embed/XQkvG0W8xEs'), 'XQkvG0W8xEs');
  assert.equal(parseYouTubeVideoId('not a url'), null);
});

test('mapYouTubeErrorCodeToReason maps embed restriction and missing video codes honestly', () => {
  assert.equal(mapYouTubeErrorCodeToReason(101), 'embed_disabled');
  assert.equal(mapYouTubeErrorCodeToReason(150), 'embed_disabled');
  assert.equal(mapYouTubeErrorCodeToReason(153), 'embed_disabled');
  assert.equal(mapYouTubeErrorCodeToReason(100), 'not_found');
  assert.equal(mapYouTubeErrorCodeToReason(2), 'player_error');
});

test('resolveMusicStatus reflects unavailable, loading, blocked, muted, interrupted, playing, and paused honestly', () => {
  assert.equal(
    resolveMusicStatus({
      isLoading: true,
      isPlaying: false,
      isMuted: false,
      autoplayBlocked: false,
      wasInterrupted: false,
      unavailableReason: 'embed_disabled',
    }),
    'unavailable'
  );
  assert.equal(
    resolveMusicStatus({
      isLoading: true,
      isPlaying: false,
      isMuted: false,
      autoplayBlocked: false,
      wasInterrupted: false,
      unavailableReason: null,
    }),
    'loading'
  );
  assert.equal(
    resolveMusicStatus({
      isPlaying: false,
      isMuted: false,
      autoplayBlocked: true,
      wasInterrupted: false,
    }),
    'blocked'
  );
  assert.equal(
    resolveMusicStatus({
      isPlaying: true,
      isMuted: true,
      autoplayBlocked: false,
      wasInterrupted: false,
    }),
    'muted'
  );
  assert.equal(
    resolveMusicStatus({
      isPlaying: false,
      isMuted: false,
      autoplayBlocked: false,
      wasInterrupted: true,
    }),
    'interrupted'
  );
  assert.equal(
    resolveMusicStatus({
      isPlaying: true,
      isMuted: false,
      autoplayBlocked: false,
      wasInterrupted: false,
    }),
    'playing'
  );
  assert.equal(
    resolveMusicStatus({
      isPlaying: false,
      isMuted: false,
      autoplayBlocked: false,
      wasInterrupted: false,
    }),
    'paused'
  );
});

test('clampMusicVolume, toYouTubeVolumePercent, and parseStoredVolume clamp cleanly', () => {
  assert.equal(clampMusicVolume(-0.5), 0);
  assert.equal(clampMusicVolume(1.8), 1);
  assert.equal(clampMusicVolume(0.456), 0.46);
  assert.equal(toYouTubeVolumePercent(0.42), 42);
  assert.equal(toYouTubeVolumePercent(1.5), 100);
  assert.equal(toYouTubeVolumePercent(-0.2), 0);
  assert.equal(parseStoredVolume('0.35'), 0.35);
  assert.equal(parseStoredVolume(null, 0.42), 0.42);
  assert.equal(parseStoredVolume('bad', 0.42), 0.42);
});

test('computeEffectiveTypingGainScale keeps typing quieter while background music plays', () => {
  assert.ok(computeEffectiveTypingGainScale(true) < computeEffectiveTypingGainScale(false));
});
