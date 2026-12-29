import React, { useRef, useState } from 'react';
import { Download, FileText, Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react';
import { CATEGORY_GRADIENTS, VISION_IMAGE_PRESETS } from '../data/content';
import { UIStrings } from '../data/uiStrings';
import { VisionCategory, VisionItem } from '../types';
import { exportVisionBoardPdf, exportVisionBoardPng } from '../utils/exportUtils';

interface VisionBoardViewProps {
  boardTitle: string;
  items: VisionItem[];
  strings: UIStrings;
  onChangeBoardTitle: (title: string) => void;
  onAddItem: (item: VisionItem) => void;
  onDeleteItem: (id: string) => void;
}

const CATEGORIES: VisionCategory[] = [
  'career',
  'health',
  'finance',
  'family',
  'travel',
  'growth',
  'creativity',
  'other',
];

export function VisionBoardView({
  boardTitle,
  items,
  strings,
  onChangeBoardTitle,
  onAddItem,
  onDeleteItem,
}: VisionBoardViewProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VisionCategory>('career');
  const [milestone, setMilestone] = useState('');
  const [quote, setQuote] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(VISION_IMAGE_PRESETS[0].url);
  const [errorMsg, setErrorMsg] = useState('');
  const [exporting, setExporting] = useState<'png' | 'pdf' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg(strings.vision.imageTooLarge);
      return;
    }
    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddItem({
      id: `vision-${Date.now()}`,
      title: trimmed,
      category,
      milestone: milestone.trim(),
      quote: quote.trim(),
      imageUrl,
      createdAt: new Date().toISOString(),
    });
    setTitle('');
    setMilestone('');
    setQuote('');
    setErrorMsg('');
  };

  const handleExportPng = async () => {
    setExporting('png');
    try {
      await exportVisionBoardPng(boardTitle, items, strings);
    } finally {
      setExporting(null);
    }
  };

  const handleExportPdf = async () => {
    setExporting('pdf');
    try {
      await exportVisionBoardPdf(boardTitle, items, strings);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="space-y-8 animate-gentle-rise">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {strings.vision.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
            {strings.vision.subheading}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportPng}
            disabled={items.length === 0 || exporting !== null}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-[#243052] bg-white dark:bg-[#0D1428] hover:border-[#D4AF6A] disabled:opacity-45 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{exporting === 'png' ? '...' : strings.common.exportPng}</span>
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={items.length === 0 || exporting !== null}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] hover:opacity-90 disabled:opacity-45 transition-opacity whitespace-nowrap"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>{exporting === 'pdf' ? '...' : strings.common.exportPdf}</span>
          </button>
        </div>
      </div>

      {/* Builder Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="board-title" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
              {strings.vision.boardTitleLabel}
            </label>
            <input
              id="board-title"
              type="text"
              value={boardTitle}
              onChange={(e) => onChangeBoardTitle(e.target.value)}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            />
          </div>
          <div>
            <label htmlFor="vision-category" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
              {strings.common.category}
            </label>
            <select
              id="vision-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as VisionCategory)}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {strings.categories[cat]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="vision-goal" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
              {strings.vision.addGoalTitle} *
            </label>
            <input
              id="vision-goal"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={strings.vision.goalPlaceholder}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            />
          </div>
          <div>
            <label htmlFor="vision-milestone" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
              {strings.vision.milestonesLabel}
            </label>
            <input
              id="vision-milestone"
              type="text"
              value={milestone}
              onChange={(e) => setMilestone(e.target.value)}
              placeholder={strings.vision.milestonePlaceholder}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            />
          </div>
          <div>
            <label htmlFor="vision-quote" className="block text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-1.5">
              Quote
            </label>
            <input
              id="vision-quote"
              type="text"
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder={strings.vision.quotePlaceholder}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            />
          </div>
        </div>

        {/* Image Picker */}
        <div>
          <div className="text-xs font-medium text-slate-600 dark:text-[#A8B2C8] mb-2">
            {strings.vision.chooseImage}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {VISION_IMAGE_PRESETS.map((preset) => {
              const selected = imageUrl === preset.url;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setImageUrl(preset.url)}
                  className={`relative w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    selected
                      ? 'border-[#9A742B] dark:border-[#D4AF6A] scale-[1.03]'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                  aria-label={`Select ${preset.label} image`}
                  title={preset.label}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setImageUrl('')}
              className={`min-h-[64px] px-4 rounded-lg border-2 text-xs font-medium bg-gradient-to-br from-[#171F3A] to-[#2B234A] text-[#E8D0A0] transition-all ${
                imageUrl === ''
                  ? 'border-[#9A742B] dark:border-[#D4AF6A]'
                  : 'border-transparent opacity-85 hover:opacity-100'
              }`}
            >
              {strings.vision.gradientOnly}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 min-h-[64px] px-4 rounded-lg border border-dashed border-slate-300 dark:border-[#32426C] text-xs font-medium text-slate-600 dark:text-[#CBD3E6] hover:border-[#D4AF6A] transition-colors"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>{strings.vision.uploadImage}</span>
            </button>
          </div>
          {errorMsg && (
            <p className="mt-2 text-xs text-rose-500">{errorMsg}</p>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{strings.vision.addToBoard}</span>
          </button>
        </div>
      </form>

      {/* Organized Vision Board Surface */}
      <section className="rounded-2xl border border-[#223057] bg-gradient-to-br from-[#070B18] via-[#0E162C] to-[#1A1633] p-6 sm:p-8 text-[#F4F1EA]">
        <div className="text-center mb-8 pb-6 border-b border-white/10">
          <div className="text-xs font-semibold tracking-widest text-[#D4AF6A] mb-2">
            2027 · {strings.appName}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-balance">
            {boardTitle || strings.vision.previewHeading}
          </h2>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-14 text-[#9AA5BE]">
            <ImageIcon className="w-10 h-10 mx-auto mb-3 opacity-50" aria-hidden="true" />
            <p className="text-sm">{strings.vision.emptyBoard}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => (
              <article
                key={item.id}
                className="group relative flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#0D1428]"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${CATEGORY_GRADIENTS[item.category]} flex items-center justify-center`}
                    >
                      <span className="font-display text-4xl font-bold text-[#D4AF6A]/45 tabular-nums">
                        2027
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1428] via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    aria-label={`${strings.common.delete} ${item.title}`}
                    className="absolute top-3 right-3 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-[#070B18]/75 text-white/80 hover:text-rose-400 hover:bg-[#070B18] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex-1 flex flex-col p-5">
                  <div className="text-xs font-medium text-[#D4AF6A] mb-1.5">
                    {strings.categories[item.category]}
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug mb-2">
                    {item.title}
                  </h3>
                  {item.milestone && (
                    <p className="text-xs text-[#B6C0D6] mb-3 leading-relaxed">
                      {strings.vision.milestonesLabel}: {item.milestone}
                    </p>
                  )}
                  {item.quote && (
                    <p className="mt-auto pt-3 border-t border-white/10 font-display italic text-xs text-[#9AA5BE] leading-relaxed">
                      “{item.quote}”
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
