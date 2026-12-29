import { Minus, Plus } from 'lucide-react';
import { CHALLENGE_DEFINITIONS } from '../data/content';
import { UIStrings } from '../data/uiStrings';
import { ChallengeProgress } from '../types';
import { computeChallengeProgress } from '../utils/calculations';

interface ChallengesViewProps {
  challenges: ChallengeProgress[];
  strings: UIStrings;
  onUpdateChallenge: (updated: ChallengeProgress) => void;
}

export function ChallengesView({
  challenges,
  strings,
  onUpdateChallenge,
}: ChallengesViewProps) {
  const activeCount = challenges.filter((c) => c.selected).length;

  const getChallengeState = (id: string, targetCount: number): ChallengeProgress => {
    return (
      challenges.find((c) => c.id === id) || {
        id,
        selected: false,
        progress: 0,
        currentCount: 0,
        targetCount,
      }
    );
  };

  return (
    <div className="space-y-8 animate-gentle-rise">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {strings.challenges.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
            {strings.challenges.subheading}
          </p>
        </div>
        <div className="text-sm text-slate-600 dark:text-[#A8B2C8] tabular-nums shrink-0">
          {strings.challenges.activeChallenges}:{' '}
          <span className="font-semibold text-[#8C6825] dark:text-[#D4AF6A]">
            {activeCount} / {CHALLENGE_DEFINITIONS.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CHALLENGE_DEFINITIONS.map((def) => {
          const item = getChallengeState(def.id, def.targetCount);
          const pct = computeChallengeProgress(item.currentCount, def.targetCount);
          return (
            <article
              key={def.id}
              className={`rounded-2xl border p-5 sm:p-6 transition-colors flex flex-col justify-between gap-5 ${
                item.selected
                  ? 'border-[#9A742B] dark:border-[#D4AF6A]/60 bg-white dark:bg-[#0F1730]'
                  : 'border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h2 className="font-display text-xl font-semibold leading-snug">
                    {def.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateChallenge({
                        ...item,
                        selected: !item.selected,
                      })
                    }
                    className={`min-h-[36px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      item.selected
                        ? 'bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18]'
                        : 'border border-slate-200 dark:border-[#243052] text-slate-600 dark:text-[#CBD3E6] hover:border-[#D4AF6A]'
                    }`}
                  >
                    {item.selected ? strings.challenges.leaveChallenge : strings.challenges.joinChallenge}
                  </button>
                </div>
                <p className="text-sm text-slate-600 dark:text-[#A8B2C8] leading-relaxed">
                  {def.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-[#192442]">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="text-slate-500 dark:text-[#8E99B3]">
                    {item.currentCount} / {def.targetCount} {def.unit}
                  </span>
                  <span className="font-semibold text-[#8C6825] dark:text-[#D4AF6A]">
                    {pct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-[#1E2A4A] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#1B2A52] dark:bg-[#D4AF6A] transition-all duration-200"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    aria-label={`${strings.challenges.decrement} for ${def.title}`}
                    disabled={item.currentCount <= 0}
                    onClick={() => {
                      const nextCount = Math.max(0, item.currentCount - 1);
                      onUpdateChallenge({
                        ...item,
                        currentCount: nextCount,
                        progress: computeChallengeProgress(nextCount, def.targetCount),
                      });
                    }}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#243052] disabled:opacity-40 hover:border-[#D4AF6A]"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`${strings.challenges.increment} for ${def.title}`}
                    disabled={item.currentCount >= def.targetCount}
                    onClick={() => {
                      const nextCount = Math.min(def.targetCount, item.currentCount + 1);
                      onUpdateChallenge({
                        ...item,
                        selected: true,
                        currentCount: nextCount,
                        progress: computeChallengeProgress(nextCount, def.targetCount),
                      });
                    }}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] disabled:opacity-40"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
