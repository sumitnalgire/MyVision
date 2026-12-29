import { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CalendarCheck,
  Compass,
  Feather,
  LayoutGrid,
  ListChecks,
  RefreshCw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { DAILY_QUOTES, HERO_BANNER_IMAGE } from '../data/content';
import { getLanguageMeta } from '../data/languages';
import { UIStrings } from '../data/uiStrings';
import { AppState, NavSection } from '../types';
import { computeGoalStats, getDailyQuoteIndex } from '../utils/calculations';

interface HomeDashboardProps {
  state: AppState;
  strings: UIStrings;
  onNavigate: (section: NavSection) => void;
  onToggleFavoriteQuote: (quoteId: string) => void;
  onOpenGreeting: () => void;
}

export function HomeDashboard({
  state,
  strings,
  onNavigate,
  onToggleFavoriteQuote,
  onOpenGreeting,
}: HomeDashboardProps) {
  const initialIndex = getDailyQuoteIndex(new Date(), DAILY_QUOTES.length);
  const [quoteIdx, setQuoteIdx] = useState(initialIndex);

  const stats = computeGoalStats(state);
  const langMeta = getLanguageMeta(state.preferences.language);
  const currentQuote = DAILY_QUOTES[quoteIdx] || DAILY_QUOTES[0];
  const isFav = state.favoriteQuoteIds.includes(currentQuote.id);
  const favoriteQuotes = DAILY_QUOTES.filter((q) =>
    state.favoriteQuoteIds.includes(q.id)
  );

  const quickLinks: {
    id: NavSection;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'vision',
      title: strings.nav.vision,
      subtitle: `${state.visionItems.length} cards`,
      icon: LayoutGrid,
    },
    {
      id: 'monthly',
      title: strings.nav.monthly,
      subtitle: `${state.monthlyGoals.length} goals`,
      icon: CalendarCheck,
    },
    {
      id: 'longterm',
      title: strings.nav.longterm,
      subtitle: `${state.longTermGoals.length} milestones`,
      icon: TrendingUp,
    },
    {
      id: 'discover',
      title: strings.nav.discover,
      subtitle: strings.discover.fieldQuestion,
      icon: Compass,
    },
    {
      id: 'challenges',
      title: strings.nav.challenges,
      subtitle: `${state.challenges.filter((c) => c.selected).length} active`,
      icon: Target,
    },
    {
      id: 'letter',
      title: strings.nav.letter,
      subtitle: `${strings.nav.bucket}: ${stats.bucketCompleted}/${stats.bucketTotal}`,
      icon: Feather,
    },
  ];

  return (
    <div className="space-y-8 animate-gentle-rise">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-[#223057] bg-[#0D1428] text-[#F4F1EA]">
        <img
          src={HERO_BANNER_IMAGE}
          alt="2027 twilight horizon"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B18]/92 via-[#070B18]/72 to-[#070B18]/35" />
        <div className="relative z-10 p-6 sm:p-9 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-[#E8D0A0] mb-2.5">
              2027 · {strings.home.languageLabel}: {langMeta.nativeName} · {strings.common.localOnlyBadge}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance mb-3">
              {strings.home.welcomeHeading}
            </h1>
            <p className="text-sm sm:text-base text-[#C7D0E4] leading-relaxed max-w-xl">
              {strings.home.welcomeSub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenGreeting}
              className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#D4AF6A] text-[#070B18] hover:bg-[#E8D0A0] transition-colors whitespace-nowrap"
            >
              {strings.common.openGreeting}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('vision')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-medium border border-white/20 bg-white/5 text-[#F4F1EA] hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              {strings.nav.vision}
            </button>
          </div>
        </div>
      </section>

      {/* Summary KPI Strip */}
      <section aria-label="Progress summary" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#8E99B3]">
            {strings.home.totalGoals}
          </div>
          <div className="mt-2 font-display text-3xl font-bold tabular-nums">
            {stats.totalGoals}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-[#8E99B3] tabular-nums">
            {stats.pendingGoals} {strings.common.pending}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#8E99B3]">
            {strings.home.completedGoals}
          </div>
          <div className="mt-2 font-display text-3xl font-bold tabular-nums text-[#8C6825] dark:text-[#D4AF6A]">
            {stats.completedGoals}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-[#8E99B3] tabular-nums">
            {stats.totalGoals > 0
              ? `${Math.round((stats.completedGoals / stats.totalGoals) * 100)}%`
              : '0%'}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#8E99B3]">
            {strings.home.overallProgress}
          </div>
          <div className="mt-2 font-display text-3xl font-bold tabular-nums">
            {stats.overallProgress}%
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-[#1E2A4A] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1B2A52] dark:bg-[#D4AF6A] transition-all duration-300"
              style={{ width: `${stats.overallProgress}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#8E99B3]">
            {strings.home.bucketCompleted}
          </div>
          <div className="mt-2 font-display text-3xl font-bold tabular-nums">
            {stats.bucketCompleted}/{stats.bucketTotal}
          </div>
          <div className="mt-2 text-xs text-slate-500 dark:text-[#8E99B3]">
            <button
              type="button"
              onClick={() => onNavigate('bucket')}
              className="hover:underline inline-flex items-center gap-1"
            >
              <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{strings.nav.bucket}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daily Motivation + Saved Quotes */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="font-display text-xl font-semibold">
                {strings.home.dailyMotivation}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavoriteQuote(currentQuote.id)}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isFav
                      ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A]/15 dark:text-[#E8D0A0] dark:border-[#D4AF6A]/40'
                      : 'border-slate-200 dark:border-[#243052] text-slate-600 dark:text-[#A8B2C8] hover:border-[#D4AF6A]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFav ? strings.home.savedFavorite : strings.home.saveFavorite}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQuoteIdx((i) => (i + 1) % DAILY_QUOTES.length)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#243052] text-slate-600 dark:text-[#A8B2C8] hover:text-slate-900 dark:hover:text-[#F4F1EA] transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{strings.home.nextQuote}</span>
                </button>
              </div>
            </div>

            <blockquote className="font-display text-xl sm:text-2xl leading-relaxed text-[#0F172A] dark:text-[#F4F1EA] mb-6">
              “{currentQuote.quote}”
            </blockquote>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-200 dark:border-[#1D2847]">
            <div>
              <div className="text-xs font-semibold text-[#8C6825] dark:text-[#D4AF6A] mb-1">
                {strings.home.productivityTip}
              </div>
              <p className="text-sm text-slate-600 dark:text-[#B4BED4] leading-relaxed">
                {currentQuote.tip}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#8C6825] dark:text-[#D4AF6A] mb-1">
                {strings.home.actionableTask}
              </div>
              <p className="text-sm text-slate-600 dark:text-[#B4BED4] leading-relaxed">
                {currentQuote.task}
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#8C6825] dark:text-[#D4AF6A] mb-1">
                {strings.home.positiveReminder}
              </div>
              <p className="text-sm text-slate-600 dark:text-[#B4BED4] leading-relaxed">
                {currentQuote.reminder}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-6 flex flex-col">
          <h2 className="font-display text-xl font-semibold mb-4">
            {strings.home.savedQuotesTitle}
          </h2>
          {favoriteQuotes.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-[#8E99B3] leading-relaxed">
              {strings.home.noFavoritesYet}
            </p>
          ) : (
            <div className="space-y-4 overflow-y-auto max-h-[260px] pr-1">
              {favoriteQuotes.map((fq) => (
                <div
                  key={fq.id}
                  className="pb-4 border-b border-slate-100 dark:border-[#192442] last:border-b-0 last:pb-0"
                >
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-[#D4DCEE]">
                    “{fq.quote}”
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleFavoriteQuote(fq.id)}
                    className="mt-2 text-xs text-slate-500 dark:text-[#8E99B3] hover:text-rose-500 transition-colors"
                  >
                    {strings.common.delete}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Access */}
      <section>
        <h2 className="font-display text-xl font-semibold mb-4">
          {strings.home.quickAccess}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="group flex items-center justify-between gap-4 text-left p-5 rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] hover:border-[#9A742B] dark:hover:border-[#D4AF6A]/60 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-[#162140] text-[#1B2A52] dark:text-[#D4AF6A] shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">{link.title}</div>
                    <div className="text-xs text-slate-500 dark:text-[#8E99B3] truncate mt-0.5">
                      {link.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#D4AF6A] transition-colors"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
