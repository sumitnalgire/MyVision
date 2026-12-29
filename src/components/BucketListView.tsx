import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { UIStrings } from '../data/uiStrings';
import { BucketListItem } from '../types';

interface BucketListViewProps {
  items: BucketListItem[];
  strings: UIStrings;
  onAddItem: (item: BucketListItem) => void;
  onToggleItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

const BUCKET_CATEGORIES = ['Travel', 'Learning', 'Reading', 'Sports', 'Creativity', 'Personal'];

export function BucketListView({
  items,
  strings,
  onAddItem,
  onToggleItem,
  onDeleteItem,
}: BucketListViewProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Travel');
  const [season, setSeason] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const completedCount = items.filter((i) => i.completed).length;
  const visible = items.filter((i) => {
    if (filter === 'completed') return i.completed;
    if (filter === 'pending') return !i.completed;
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddItem({
      id: `bucket-${Date.now()}`,
      title: trimmed,
      category,
      targetSeason: season.trim(),
      completed: false,
    });
    setTitle('');
    setSeason('');
  };

  return (
    <div className="space-y-8 animate-gentle-rise">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {strings.bucket.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
            {strings.bucket.subheading}
          </p>
        </div>
        <div className="text-sm text-slate-600 dark:text-[#A8B2C8] tabular-nums shrink-0">
          {completedCount} / {items.length} {strings.common.completed}
        </div>
      </div>

      {/* Add Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
      >
        <div className="md:col-span-2">
          <label htmlFor="bucket-title" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
            {strings.common.title}
          </label>
          <input
            id="bucket-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={strings.bucket.addPlaceholder}
            className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
          />
        </div>
        <div>
          <label htmlFor="bucket-category" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
            {strings.common.category}
          </label>
          <select
            id="bucket-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full min-h-[42px] px-3 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
          >
            {BUCKET_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            placeholder={strings.bucket.seasonPlaceholder}
            aria-label="Target season"
            className="flex-1 min-w-0 min-h-[42px] px-3 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[42px] px-4 rounded-lg bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] shrink-0"
            aria-label={strings.common.add}
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      {/* Filters */}
      <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0D1428] border border-slate-200 dark:border-[#1D2847]">
        {(['all', 'pending', 'completed'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`min-h-[34px] px-3.5 py-1 rounded-md text-xs font-medium transition-colors ${
              filter === key
                ? 'bg-white dark:bg-[#1B2647] text-[#0F172A] dark:text-[#F4F1EA] shadow-xs'
                : 'text-slate-600 dark:text-[#8E99B3]'
            }`}
          >
            {strings.common[key]}
          </button>
        ))}
      </div>

      {/* Bucket List Items */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#243052] p-10 text-center text-sm text-slate-500 dark:text-[#8E99B3]">
          {strings.bucket.emptyBucket}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleItem(item.id)}
                  aria-label={item.completed ? `Uncheck ${item.title}` : `Complete ${item.title}`}
                  className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    item.completed
                      ? 'bg-[#1B2A52] border-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:border-[#D4AF6A] dark:text-[#070B18]'
                      : 'border-slate-300 dark:border-[#34446F] hover:border-[#D4AF6A]'
                  }`}
                >
                  {item.completed && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
                <div className="min-w-0">
                  <div
                    className={`text-sm sm:text-base font-medium leading-snug ${
                      item.completed ? 'line-through text-slate-400 dark:text-[#78839E]' : ''
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#8E99B3] mt-1">
                    {item.category}
                    {item.targetSeason ? ` · ${item.targetSeason}` : ''}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onDeleteItem(item.id)}
                aria-label={`${strings.common.delete} ${item.title}`}
                className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500 shrink-0"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
