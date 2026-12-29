import { AppState, LongTermGoal, LongTermHorizon, MonthlyGoal } from '../types';

export interface GoalStats {
  totalGoals: number;
  completedGoals: number;
  pendingGoals: number;
  overallProgress: number;
  bucketTotal: number;
  bucketCompleted: number;
}

export interface MonthlyChartDatum {
  monthIndex: number;
  label: string;
  total: number;
  completed: number;
  avgProgress: number;
}

export interface HorizonSummary {
  horizon: LongTermHorizon;
  count: number;
  avgProgress: number;
}

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function computeGoalStats(state: AppState): GoalStats {
  const monthly = state.monthlyGoals;
  const longTerm = state.longTermGoals;
  const totalGoals = monthly.length + longTerm.length;

  const monthlyCompleted = monthly.filter((g) => g.completed || g.progress >= 100).length;
  const longTermCompleted = longTerm.filter((g) => g.progress >= 100).length;
  const completedGoals = monthlyCompleted + longTermCompleted;
  const pendingGoals = Math.max(0, totalGoals - completedGoals);

  let progressSum = 0;
  for (const g of monthly) {
    progressSum += g.completed ? 100 : clampPercentage(g.progress);
  }
  for (const g of longTerm) {
    progressSum += clampPercentage(g.progress);
  }

  const overallProgress = totalGoals > 0 ? Math.round(progressSum / totalGoals) : 0;
  const bucketTotal = state.bucketList.length;
  const bucketCompleted = state.bucketList.filter((item) => item.completed).length;

  return {
    totalGoals,
    completedGoals,
    pendingGoals,
    overallProgress,
    bucketTotal,
    bucketCompleted,
  };
}

export function computeMonthlyBreakdown(
  goals: MonthlyGoal[],
  monthLabels: string[]
): MonthlyChartDatum[] {
  return Array.from({ length: 12 }, (_, idx) => {
    const monthGoals = goals.filter((g) => g.month === idx);
    const total = monthGoals.length;
    const completed = monthGoals.filter((g) => g.completed || g.progress >= 100).length;
    const avgProgress =
      total > 0
        ? Math.round(
            monthGoals.reduce((sum, g) => sum + (g.completed ? 100 : clampPercentage(g.progress)), 0) /
              total
          )
        : 0;
    return {
      monthIndex: idx,
      label: (monthLabels[idx] || '').slice(0, 3),
      total,
      completed,
      avgProgress,
    };
  });
}

export function computeHorizonSummaries(goals: LongTermGoal[]): HorizonSummary[] {
  const horizons: LongTermHorizon[] = ['1year', '3year', '5year'];
  return horizons.map((horizon) => {
    const items = goals.filter((g) => g.horizon === horizon);
    const count = items.length;
    const avgProgress =
      count > 0
        ? Math.round(items.reduce((sum, g) => sum + clampPercentage(g.progress), 0) / count)
        : 0;
    return { horizon, count, avgProgress };
  });
}

export function computeChallengeProgress(currentCount: number, targetCount: number): number {
  if (targetCount <= 0) return 0;
  return clampPercentage((Math.max(0, currentCount) / targetCount) * 100);
}

export function pickNextWishIndex(currentIndex: number, total: number, randomValue = Math.random()): number {
  if (total <= 1) return 0;
  const step = 1 + Math.floor(Math.max(0, Math.min(0.9999, randomValue)) * (total - 1));
  return (currentIndex + step) % total;
}

export function getDailyQuoteIndex(date: Date, total: number): number {
  if (total <= 0) return 0;
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  return Math.abs(dayOfYear) % total;
}

export function validateImportedBackup(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<AppState>;
  if (!candidate.preferences || typeof candidate.preferences !== 'object') return null;
  if (!Array.isArray(candidate.monthlyGoals) || !Array.isArray(candidate.longTermGoals)) return null;
  if (!Array.isArray(candidate.visionItems) || !Array.isArray(candidate.bucketList)) return null;
  if (!Array.isArray(candidate.challenges) || !candidate.letter) return null;

  return {
    version: typeof candidate.version === 'number' ? candidate.version : 1,
    preferences: {
      ...candidate.preferences,
      language: candidate.preferences.language || 'en',
      languageSelected: Boolean(candidate.preferences.languageSelected),
      greetingSeen: Boolean(candidate.preferences.greetingSeen),
      theme: candidate.preferences.theme === 'light' ? 'light' : 'dark',
      boardTitle: typeof candidate.preferences.boardTitle === 'string'
        ? candidate.preferences.boardTitle
        : 'My 2027 Vision Board',
      selectedField: candidate.preferences.selectedField || 'engineering',
      selectedHobbies: Array.isArray(candidate.preferences.selectedHobbies)
        ? candidate.preferences.selectedHobbies
        : [],
    },
    visionItems: candidate.visionItems,
    monthlyGoals: candidate.monthlyGoals,
    longTermGoals: candidate.longTermGoals,
    challenges: candidate.challenges,
    bucketList: candidate.bucketList,
    favoriteQuoteIds: Array.isArray(candidate.favoriteQuoteIds) ? candidate.favoriteQuoteIds : [],
    letter: {
      mindset: String(candidate.letter.mindset || ''),
      dreams: String(candidate.letter.dreams || ''),
      expectations: String(candidate.letter.expectations || ''),
      promises: String(candidate.letter.promises || ''),
      achievements: String(candidate.letter.achievements || ''),
      updatedAt: String(candidate.letter.updatedAt || ''),
    },
    lastSavedAt: new Date().toISOString(),
  };
}
