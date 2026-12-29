import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { UIStrings } from '../data/uiStrings';
import { LongTermGoal, LongTermHorizon, VisionCategory } from '../types';
import { clampPercentage, computeHorizonSummaries } from '../utils/calculations';

interface LongTermPlannerViewProps {
  goals: LongTermGoal[];
  strings: UIStrings;
  onAddGoal: (goal: LongTermGoal) => void;
  onUpdateGoal: (goal: LongTermGoal) => void;
  onDeleteGoal: (id: string) => void;
}

const HORIZONS: LongTermHorizon[] = ['1year', '3year', '5year'];
const CATEGORIES: VisionCategory[] = [
  'career', 'health', 'finance', 'family', 'travel', 'growth', 'creativity', 'other',
];

export function LongTermPlannerView({
  goals,
  strings,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}: LongTermPlannerViewProps) {
  const [activeHorizon, setActiveHorizon] = useState<LongTermHorizon>('1year');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetDate, setTargetDate] = useState('2027-12-31');
  const [category, setCategory] = useState<VisionCategory>('career');

  const horizonLabels: Record<LongTermHorizon, string> = {
    '1year': strings.longterm.year1,
    '3year': strings.longterm.year3,
    '5year': strings.longterm.year5,
  };

  const summaries = computeHorizonSummaries(goals).map((s) => ({
    ...s,
    label: horizonLabels[s.horizon],
  }));

  const handleSelectHorizon = (h: LongTermHorizon) => {
    setActiveHorizon(h);
    setTargetDate(h === '1year' ? '2027-12-31' : h === '3year' ? '2029-12-31' : '2031-12-31');
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddGoal({
      id: `lt-${Date.now()}`,
      horizon: activeHorizon,
      title: trimmed,
      description: description.trim(),
      targetDate,
      category,
      progress: 0,
    });
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-8 animate-gentle-rise">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          {strings.longterm.heading}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
          {strings.longterm.subheading}
        </p>
      </div>

      {/* Horizon Chart + Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold mb-4">
            {strings.longterm.chartTitle}
          </h2>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summaries} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(139,123,200,0.08)' }}
                  contentStyle={{
                    backgroundColor: '#0D1428',
                    borderColor: 'rgba(212,175,106,0.35)',
                    borderRadius: '10px',
                    color: '#F4F1EA',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="avgProgress" name={strings.common.progress} fill="#8B7BC8" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {summaries.map((s) => (
            <button
              key={s.horizon}
              type="button"
              onClick={() => handleSelectHorizon(s.horizon)}
              className={`flex-1 flex items-center justify-between text-left p-5 rounded-xl border transition-colors ${
                activeHorizon === s.horizon
                  ? 'border-[#9A742B] bg-[#1B2A52] text-white dark:bg-[#162140] dark:border-[#D4AF6A]'
                  : 'border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] hover:border-[#D4AF6A]'
              }`}
            >
              <div>
                <div className="text-sm font-semibold">{s.label}</div>
                <div className={`text-xs mt-1 tabular-nums ${activeHorizon === s.horizon ? 'text-[#E8D0A0]' : 'text-slate-500 dark:text-[#8E99B3]'}`}>
                  {s.count} goals
                </div>
              </div>
              <div className="font-display text-2xl font-bold tabular-nums">
                {s.avgProgress}%
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Add Long-Term Goal */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap gap-2">
          {HORIZONS.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => handleSelectHorizon(h)}
              className={`min-h-[38px] px-4 rounded-lg text-xs font-medium border transition-colors ${
                activeHorizon === h
                  ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A] dark:text-[#070B18] dark:border-[#D4AF6A]'
                  : 'border-slate-200 dark:border-[#243052] text-slate-600 dark:text-[#A8B2C8]'
              }`}
            >
              {horizonLabels[h]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={`${horizonLabels[activeHorizon]} · ${strings.common.title}`}
            className="min-h-[42px] px-3.5 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as VisionCategory)}
            aria-label={strings.common.category}
            className="min-h-[42px] px-3.5 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {strings.categories[c]}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            aria-label={strings.common.targetDate}
            className="min-h-[42px] px-3.5 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm tabular-nums"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={strings.common.description}
            className="flex-1 min-h-[42px] px-3.5 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 rounded-lg text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{strings.longterm.addGoal}</span>
          </button>
        </div>
      </form>

      {/* Multi-Year Timeline */}
      <section className="space-y-6">
        <h2 className="font-display text-xl font-semibold">
          {strings.longterm.timelineTitle}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {HORIZONS.map((h) => {
            const list = goals.filter((g) => g.horizon === h);
            return (
              <div key={h} className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-[#1D2847]">
                  <h3 className="font-semibold text-sm text-[#8C6825] dark:text-[#D4AF6A]">
                    {horizonLabels[h]}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-[#8E99B3] tabular-nums">
                    {h === '1year' ? '2027' : h === '3year' ? '2027–2029' : '2027–2031'}
                  </span>
                </div>

                {list.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-[#8E99B3] py-4">
                    {strings.longterm.emptyHorizon}
                  </p>
                ) : (
                  list.map((goal) => (
                    <article
                      key={goal.id}
                      className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs text-slate-500 dark:text-[#8E99B3]">
                            {strings.categories[goal.category]} · {goal.targetDate}
                          </div>
                          <h4 className="font-semibold text-sm sm:text-base mt-1 leading-snug">
                            {goal.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteGoal(goal.id)}
                          aria-label={`${strings.common.delete} ${goal.title}`}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      {goal.description && (
                        <p className="text-xs text-slate-600 dark:text-[#A8B2C8] leading-relaxed">
                          {goal.description}
                        </p>
                      )}

                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={goal.progress}
                          aria-label={`${goal.title} progress`}
                          onChange={(e) =>
                            onUpdateGoal({
                              ...goal,
                              progress: clampPercentage(Number(e.target.value)),
                            })
                          }
                          className="flex-1 accent-[#8B7BC8]"
                        />
                        <span className="w-10 text-right text-xs font-semibold tabular-nums">
                          {goal.progress}%
                        </span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
