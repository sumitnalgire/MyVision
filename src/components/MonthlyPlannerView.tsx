import React, { useState } from 'react';
import {
  Check,
  Edit3,
  FileText,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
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
import { AppState, MonthlyGoal } from '../types';
import { clampPercentage, computeMonthlyBreakdown } from '../utils/calculations';
import { exportGoalPlannerPdf } from '../utils/exportUtils';

interface MonthlyPlannerViewProps {
  state: AppState;
  strings: UIStrings;
  onAddGoal: (goal: MonthlyGoal) => void;
  onUpdateGoal: (goal: MonthlyGoal) => void;
  onDeleteGoal: (id: string) => void;
}

type StatusFilter = 'all' | 'completed' | 'pending';

export function MonthlyPlannerView({
  state,
  strings,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}: MonthlyPlannerViewProps) {
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newDeadline, setNewDeadline] = useState('2027-01-31');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDeadline, setEditDeadline] = useState('');

  const monthlyData = computeMonthlyBreakdown(state.monthlyGoals, strings.months);
  const monthGoals = state.monthlyGoals.filter((g) => g.month === selectedMonth);
  const filteredGoals = monthGoals.filter((g) => {
    if (filter === 'completed') return g.completed;
    if (filter === 'pending') return !g.completed;
    return true;
  });

  const currentSummary = monthlyData[selectedMonth];

  const handleSelectMonth = (monthIdx: number) => {
    setSelectedMonth(monthIdx);
    const monthStr = String(monthIdx + 1).padStart(2, '0');
    const lastDay = new Date(2027, monthIdx + 1, 0).getDate();
    setNewDeadline(`2027-${monthStr}-${String(lastDay).padStart(2, '0')}`);
    setEditingId(null);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddGoal({
      id: `m-${Date.now()}`,
      month: selectedMonth,
      title: trimmed,
      deadline: newDeadline,
      progress: 0,
      completed: false,
    });
    setNewTitle('');
  };

  const startEdit = (goal: MonthlyGoal) => {
    setEditingId(goal.id);
    setEditTitle(goal.title);
    setEditDeadline(goal.deadline);
  };

  const saveEdit = (goal: MonthlyGoal) => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onUpdateGoal({
      ...goal,
      title: trimmed,
      deadline: editDeadline,
    });
    setEditingId(null);
  };

  const toggleCompleted = (goal: MonthlyGoal) => {
    const nextCompleted = !goal.completed;
    onUpdateGoal({
      ...goal,
      completed: nextCompleted,
      progress: nextCompleted ? 100 : goal.progress === 100 ? 50 : goal.progress,
    });
  };

  return (
    <div className="space-y-8 animate-gentle-rise">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {strings.monthly.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
            {strings.monthly.subheading}
          </p>
        </div>
        <button
          type="button"
          onClick={() => exportGoalPlannerPdf(state, strings)}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>{strings.monthly.downloadPlannerPdf}</span>
        </button>
      </div>

      {/* Yearly Progress Chart */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6">
        <h2 className="font-display text-lg font-semibold mb-4">
          {strings.monthly.yearlyChartTitle}
        </h2>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip
                cursor={{ fill: 'rgba(212,175,106,0.08)' }}
                contentStyle={{
                  backgroundColor: '#0D1428',
                  borderColor: 'rgba(212,175,106,0.35)',
                  borderRadius: '10px',
                  color: '#F4F1EA',
                  fontSize: '12px',
                }}
              />
              <Bar
                dataKey="avgProgress"
                name={strings.common.progress}
                fill="#D4AF6A"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Month Picker */}
      <div
        role="tablist"
        aria-label="Months of 2027"
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-12 gap-2"
      >
        {strings.months.map((mName, idx) => {
          const isActive = idx === selectedMonth;
          const count = monthlyData[idx].total;
          return (
            <button
              key={mName}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${mName} 2027 (${count} goals)`}
              onClick={() => handleSelectMonth(idx)}
              className={`min-h-[42px] px-2 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap tabular-nums flex items-center justify-center gap-1 ${
                isActive
                  ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A] dark:text-[#070B18] dark:border-[#D4AF6A]'
                  : 'border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] text-slate-600 dark:text-[#A8B2C8] hover:border-[#D4AF6A]'
              }`}
            >
              <span>{mName.slice(0, 3)}</span>
              {count > 0 && (
                <span className={`text-[10px] ${isActive ? 'opacity-80' : 'text-slate-400'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Add Monthly Goal Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 flex flex-col md:flex-row items-stretch md:items-end gap-4"
      >
        <div className="flex-1">
          <label htmlFor="monthly-goal-title" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
            {strings.months[selectedMonth]} 2027 · {strings.common.title}
          </label>
          <input
            id="monthly-goal-title"
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={strings.monthly.goalTitlePlaceholder}
            className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
          />
        </div>
        <div className="md:w-48">
          <label htmlFor="monthly-goal-deadline" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
            {strings.common.deadline}
          </label>
          <input
            id="monthly-goal-deadline"
            type="date"
            value={newDeadline}
            onChange={(e) => setNewDeadline(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-lg text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] hover:opacity-90 whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{strings.monthly.addGoal}</span>
        </button>
      </form>

      {/* Summary & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-sm text-slate-600 dark:text-[#A8B2C8] tabular-nums">
          <span className="font-semibold text-[#0F172A] dark:text-[#F4F1EA]">
            {strings.months[selectedMonth]} 2027
          </span>
          <span className="mx-2">·</span>
          <span>
            {currentSummary.completed}/{currentSummary.total} {strings.common.completed}
          </span>
          <span className="mx-2">·</span>
          <span>{currentSummary.avgProgress}% {strings.common.progress}</span>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0D1428] border border-slate-200 dark:border-[#1D2847]">
          {(['all', 'pending', 'completed'] as StatusFilter[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                filter === key
                  ? 'bg-white dark:bg-[#1B2647] text-[#0F172A] dark:text-[#F4F1EA] shadow-xs'
                  : 'text-slate-600 dark:text-[#8E99B3] hover:text-slate-900 dark:hover:text-[#F4F1EA]'
              }`}
            >
              {strings.common[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Goal List */}
      {filteredGoals.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#243052] p-10 text-center text-sm text-slate-500 dark:text-[#8E99B3]">
          {strings.monthly.emptyMonth}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredGoals.map((goal) => {
            const isEditing = editingId === goal.id;
            return (
              <div
                key={goal.id}
                className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-4 sm:p-5 space-y-3"
              >
                {isEditing ? (
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="flex-1 min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
                      aria-label="Edit goal title"
                    />
                    <input
                      type="date"
                      value={editDeadline}
                      onChange={(e) => setEditDeadline(e.target.value)}
                      className="min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm tabular-nums"
                      aria-label="Edit goal deadline"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => saveEdit(goal)}
                        className="min-h-[40px] px-4 rounded-lg text-xs font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18]"
                      >
                        {strings.common.save}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        aria-label={strings.common.cancel}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#243052]"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => toggleCompleted(goal)}
                          aria-label={goal.completed ? `Mark '${goal.title}' pending` : `Mark '${goal.title}' completed`}
                          className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            goal.completed
                              ? 'bg-[#1B2A52] border-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:border-[#D4AF6A] dark:text-[#070B18]'
                              : 'border-slate-300 dark:border-[#34446F] hover:border-[#D4AF6A]'
                          }`}
                        >
                          {goal.completed && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </button>
                        <div className="min-w-0">
                          <div
                            className={`text-sm sm:text-base font-medium leading-snug ${
                              goal.completed ? 'line-through text-slate-400 dark:text-[#78839E]' : ''
                            }`}
                          >
                            {goal.title}
                          </div>
                          <div className="mt-1 text-xs text-slate-500 dark:text-[#8E99B3] tabular-nums">
                            {goal.deadline ? `${strings.common.deadline}: ${goal.deadline} · ` : ''}
                            {goal.completed ? strings.common.completed : strings.common.pending}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(goal)}
                          aria-label={`${strings.common.edit} ${goal.title}`}
                          className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#192442]"
                        >
                          <Edit3 className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteGoal(goal.id)}
                          aria-label={`${strings.common.delete} ${goal.title}`}
                          className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-slate-500 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-[#192442]"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-9">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={goal.progress}
                        aria-label={`${goal.title} progress percentage`}
                        onChange={(e) => {
                          const val = clampPercentage(Number(e.target.value));
                          onUpdateGoal({
                            ...goal,
                            progress: val,
                            completed: val >= 100,
                          });
                        }}
                        className="flex-1 accent-[#1B2A52] dark:accent-[#D4AF6A]"
                      />
                      <span className="w-11 text-right text-xs font-semibold tabular-nums text-[#8C6825] dark:text-[#D4AF6A]">
                        {goal.progress}%
                      </span>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
