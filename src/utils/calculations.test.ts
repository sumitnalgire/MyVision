import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampPercentage,
  computeChallengeProgress,
  computeGoalStats,
  computeHorizonSummaries,
  computeMonthlyBreakdown,
  getDailyQuoteIndex,
  pickNextWishIndex,
  validateImportedBackup,
} from './calculations';
import { createDefaultState } from '../data/content';

test('clampPercentage bounds values between 0 and 100', () => {
  assert.equal(clampPercentage(-15), 0);
  assert.equal(clampPercentage(142), 100);
  assert.equal(clampPercentage(63.6), 64);
  assert.equal(clampPercentage(Number.NaN), 0);
});

test('computeGoalStats computes totals, completion, and bucket counts accurately', () => {
  const state = createDefaultState();
  state.monthlyGoals = [
    { id: '1', month: 0, title: 'A', deadline: '2027-01-10', progress: 100, completed: true },
    { id: '2', month: 0, title: 'B', deadline: '2027-01-20', progress: 50, completed: false },
  ];
  state.longTermGoals = [
    { id: '3', horizon: '1year', title: 'C', description: '', targetDate: '2027-12-31', category: 'career', progress: 50 },
  ];
  state.bucketList = [
    { id: 'b1', title: 'Trip', category: 'Travel', completed: true },
    { id: 'b2', title: 'Book', category: 'Reading', completed: false },
  ];
  const stats = computeGoalStats(state);
  assert.equal(stats.totalGoals, 3);
  assert.equal(stats.completedGoals, 1);
  assert.equal(stats.pendingGoals, 2);
  assert.equal(stats.overallProgress, 67);
  assert.equal(stats.bucketCompleted, 1);
  assert.equal(stats.bucketTotal, 2);
});

test('computeMonthlyBreakdown produces 12 months with accurate averages', () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const result = computeMonthlyBreakdown(
    [
      { id: '1', month: 0, title: 'G1', deadline: '', progress: 100, completed: true },
      { id: '2', month: 0, title: 'G2', deadline: '', progress: 40, completed: false },
    ],
    months
  );
  assert.equal(result.length, 12);
  assert.equal(result[0].total, 2);
  assert.equal(result[0].completed, 1);
  assert.equal(result[0].avgProgress, 70);
  assert.equal(result[1].total, 0);
  assert.equal(result[1].avgProgress, 0);
});

test('computeHorizonSummaries aggregates 1year, 3year, and 5year horizons', () => {
  const summaries = computeHorizonSummaries([
    { id: '1', horizon: '1year', title: 'A', description: '', targetDate: '2027-12-31', category: 'career', progress: 40 },
    { id: '2', horizon: '1year', title: 'B', description: '', targetDate: '2027-12-31', category: 'health', progress: 80 },
    { id: '3', horizon: '5year', title: 'C', description: '', targetDate: '2031-12-31', category: 'growth', progress: 20 },
  ]);
  assert.equal(summaries[0].avgProgress, 60);
  assert.equal(summaries[1].count, 0);
  assert.equal(summaries[2].avgProgress, 20);
});

test('computeChallengeProgress calculates safe percentages', () => {
  assert.equal(computeChallengeProgress(3, 12), 25);
  assert.equal(computeChallengeProgress(15, 12), 100);
  assert.equal(computeChallengeProgress(1, 0), 0);
});

test('pickNextWishIndex always advances to a different wish when total > 1', () => {
  assert.notEqual(pickNextWishIndex(0, 12, 0), 0);
  assert.notEqual(pickNextWishIndex(5, 12, 0.99), 5);
  assert.equal(pickNextWishIndex(0, 1, 0.5), 0);
});

test('getDailyQuoteIndex returns bounded deterministic index', () => {
  const idx = getDailyQuoteIndex(new Date('2027-01-15'), 7);
  assert.ok(idx >= 0 && idx < 7);
});

test('validateImportedBackup accepts valid state and rejects invalid input', () => {
  const valid = createDefaultState();
  assert.ok(validateImportedBackup(valid));
  assert.equal(validateImportedBackup(null), null);
  assert.equal(validateImportedBackup({ hello: 'world' }), null);
});
