import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CITY_METRICS,
  applyCityDecision,
  calculateCityOverallHealth,
  calculateMasteryRank,
  calculateStageStars,
  clampMetric,
  createInitialStageResults,
  evaluateResourceSort,
  isSequenceOrderCorrect,
  loadLessonConfig,
  loadSavedProgress,
  moveSequenceItem,
  saveLessonConfig,
  saveRunProgress,
  summarizeRun,
} from './engine';
import { DEFAULT_LESSON_CONFIG, STAGE3_SEQUENCE_STEPS } from './content';

test('evaluateResourceSort awards base points and streak bonus on correct answers', () => {
  const first = evaluateResourceSort('renewable', 'renewable', 0);
  assert.equal(first.isCorrect, true);
  assert.equal(first.pointsDelta, 15);
  assert.equal(first.nextStreak, 1);

  const third = evaluateResourceSort('nonrenewable', 'nonrenewable', 2);
  assert.equal(third.isCorrect, true);
  assert.equal(third.pointsDelta, 20);
  assert.equal(third.nextStreak, 3);

  const wrong = evaluateResourceSort('renewable', 'nonrenewable', 3);
  assert.equal(wrong.isCorrect, false);
  assert.equal(wrong.pointsDelta, 0);
  assert.equal(wrong.nextStreak, 0);
});

test('moveSequenceItem reorders steps and isSequenceOrderCorrect detects exact order', () => {
  assert.equal(isSequenceOrderCorrect(STAGE3_SEQUENCE_STEPS), false);

  const sorted = [...STAGE3_SEQUENCE_STEPS].sort((a, b) => a.correctOrder - b.correctOrder);
  assert.equal(isSequenceOrderCorrect(sorted), true);

  const swapped = moveSequenceItem(sorted, 0, 1);
  assert.equal(swapped[0].correctOrder, 2);
  assert.equal(swapped[1].correctOrder, 1);
  assert.equal(isSequenceOrderCorrect(swapped), false);
});

test('applyCityDecision updates metrics and clamps values within 0..100', () => {
  const improved = applyCityDecision(INITIAL_CITY_METRICS, {
    environment: 18,
    resources: 20,
    cleanEnergy: 22,
  });
  assert.deepEqual(improved, { environment: 63, resources: 65, cleanEnergy: 67 });
  assert.equal(calculateCityOverallHealth(improved), 65);

  const cappedHigh = applyCityDecision(
    { environment: 95, resources: 95, cleanEnergy: 95 },
    { environment: 20, resources: 20, cleanEnergy: 20 }
  );
  assert.deepEqual(cappedHigh, { environment: 100, resources: 100, cleanEnergy: 100 });

  const cappedLow = applyCityDecision(
    { environment: 5, resources: 5, cleanEnergy: 5 },
    { environment: -20, resources: -20, cleanEnergy: -20 }
  );
  assert.deepEqual(cappedLow, { environment: 0, resources: 0, cleanEnergy: 0 });
  assert.equal(clampMetric(142.8), 100);
});

test('calculateStageStars and summarizeRun aggregate stage performance accurately', () => {
  assert.equal(calculateStageStars(0), 3);
  assert.equal(calculateStageStars(2), 2);
  assert.equal(calculateStageStars(4), 1);

  const results = createInitialStageResults();
  results[1] = { stageId: 1, completed: true, score: 130, mistakes: 0, stars: 3 };
  results[2] = { stageId: 2, completed: true, score: 100, mistakes: 1, stars: 2 };
  results[3] = { stageId: 3, completed: true, score: 95, mistakes: 0, stars: 3 };
  results[4] = { stageId: 4, completed: true, score: 120, mistakes: 0, stars: 3 };

  const summary = summarizeRun(results);
  assert.equal(summary.totalScore, 445);
  assert.equal(summary.totalStars, 11);
  assert.equal(summary.completedCount, 4);

  const rank = calculateMasteryRank(11, 12);
  assert.equal(rank.title, 'قائد حُماة الكوكب الذهبي');
});

test('progress and lesson config persist and sanitize cleanly in storage', () => {
  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
  };

  const initialProgress = loadSavedProgress(mockStorage);
  assert.deepEqual(initialProgress, { bestScore: 0, bestStars: 0, completedRuns: 0 });

  const saved = saveRunProgress(initialProgress, 420, 11, mockStorage);
  assert.deepEqual(saved, { bestScore: 420, bestStars: 11, completedRuns: 1 });
  assert.deepEqual(loadSavedProgress(mockStorage), saved);

  const updatedConfig = saveLessonConfig(
    {
      ...DEFAULT_LESSON_CONFIG,
      teacherName: '  هيثم الشريف  ',
      schoolName: 'زيد بن عمير الكندي',
      customLogoDataUrl: 'https://invalid.example/logo.png',
    },
    mockStorage
  );
  assert.equal(updatedConfig.teacherName, 'هيثم الشريف');
  assert.equal(updatedConfig.customLogoDataUrl, null);
  assert.equal(loadLessonConfig(mockStorage).schoolName, 'زيد بن عمير الكندي');
});
