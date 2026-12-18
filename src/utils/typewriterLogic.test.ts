import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeKeystrokeAcoustics,
  computeNextCharDelayMs,
  normalizeLanguage,
  resolveTypingSoundPreference,
  segmentGraphemes,
} from './typewriterLogic';

test('normalizeLanguage and resolveTypingSoundPreference persist defaults cleanly', () => {
  assert.equal(normalizeLanguage(null), 'en');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('si'), 'si');
  assert.equal(normalizeLanguage('fr'), 'en');

  assert.equal(resolveTypingSoundPreference(null), true);
  assert.equal(resolveTypingSoundPreference('on'), true);
  assert.equal(resolveTypingSoundPreference('off'), false);
});

test('segmentGraphemes keeps Sinhala conjuncts and diacritics intact', () => {
  const phrase = 'ශ්‍රී ලංකාවේ පළමු මහා අගනුවර';
  const clusters = segmentGraphemes(phrase);
  assert.equal(clusters.join(''), phrase);
  // First syllable cluster keeps ශ්‍රී together cleanly
  assert.equal(clusters[0], 'ශ්‍රී');
  assert.equal(clusters[1], ' ');
  assert.ok(clusters.length < phrase.length);
});

test('computeNextCharDelayMs adds natural pauses after sentences and clauses', () => {
  const normal = computeNextCharDelayMs('a', 25, 0.5);
  const comma = computeNextCharDelayMs(',', 25, 0.5);
  const period = computeNextCharDelayMs('.', 25, 0.5);

  assert.ok(comma > normal * 2.5);
  assert.ok(period > comma * 1.5);
});

test('computeKeystrokeAcoustics produces subtle varied acoustic profiles', () => {
  const spaceClick = computeKeystrokeAcoustics(' ', 1);
  const letterA = computeKeystrokeAcoustics('a', 2);
  const letterB = computeKeystrokeAcoustics('b', 3);

  assert.ok(spaceClick && letterA && letterB);
  assert.ok(letterA.gain < 0.05);
  assert.notEqual(letterA.pitchHz, letterB.pitchHz);
});
