import React, { useState } from 'react';
import {
  CalendarCheck,
  Compass,
  Feather,
  Home,
  LayoutGrid,
  ListChecks,
  Menu,
  Moon,
  Settings,
  Sun,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { UIStrings } from '../data/uiStrings';
import { NavSection, ThemeMode } from '../types';

interface AppShellProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  strings: UIStrings;
  languageName: string;
  onOpenGreeting: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  strings,
  languageName,
  onOpenGreeting,
  children,
}: AppShellProps) {
  const [moreOpen, setMoreOpen] = useState(false);

  const navItems: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: strings.nav.home, icon: Home },
    { id: 'vision', label: strings.nav.vision, icon: LayoutGrid },
    { id: 'monthly', label: strings.nav.monthly, icon: CalendarCheck },
    { id: 'longterm', label: strings.nav.longterm, icon: TrendingUp },
    { id: 'discover', label: strings.nav.discover, icon: Compass },
    { id: 'challenges', label: strings.nav.challenges, icon: Target },
    { id: 'bucket', label: strings.nav.bucket, icon: ListChecks },
    { id: 'letter', label: strings.nav.letter, icon: Feather },
    { id: 'settings', label: strings.nav.settings, icon: Settings },
  ];

  const primaryMobileItems = navItems.slice(0, 4);
  const overflowMobileItems = navItems.slice(4);
  const activeLabel = navItems.find((i) => i.id === activeSection)?.label || strings.nav.home;

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex bg-[#F6F7FB] dark:bg-[#070B18] text-[#0F172A] dark:text-[#F4F1EA]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0B1122] z-30">
        <div className="px-6 py-6 border-b border-slate-200 dark:border-[#1D2847]">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] rounded-md"
          >
            <div className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F4F1EA]">
              {strings.appName}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#8E99B3] mt-1">
              2027 · {languageName}
            </div>
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1B2A52] text-white dark:bg-[#D4AF6A]/15 dark:text-[#E8D0A0]'
                    : 'text-slate-600 dark:text-[#A8B2C8] hover:bg-slate-100 dark:hover:bg-[#141D36] hover:text-slate-900 dark:hover:text-[#F4F1EA]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-slate-200 dark:border-[#1D2847] space-y-2">
          <button
            type="button"
            onClick={onOpenGreeting}
            className="w-full flex items-center justify-center gap-2 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#243052] text-slate-700 dark:text-[#E8D0A0] hover:bg-slate-50 dark:hover:bg-[#141D36] transition-colors whitespace-nowrap"
          >
            <span>{strings.common.openGreeting}</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-[#A8B2C8] hover:bg-slate-100 dark:hover:bg-[#141D36] transition-colors"
            aria-label={theme === 'dark' ? strings.common.lightMode : strings.common.darkMode}
          >
            <span>{theme === 'dark' ? strings.common.lightMode : strings.common.darkMode}</span>
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#1B2A52]" aria-hidden="true" />
            )}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Compact Mobile Top Header (52px) */}
        <header className="lg:hidden sticky top-0 z-30 h-[52px] flex items-center justify-between px-4 border-b border-slate-200 dark:border-[#1D2847] bg-white/90 dark:bg-[#0B1122]/90 backdrop-blur-md">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-base font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            {strings.appName}
          </button>
          <span className="text-xs font-medium text-slate-500 dark:text-[#A8B2C8] truncate px-2">
            {activeLabel}
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? strings.common.lightMode : strings.common.darkMode}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#141D36] shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#1B2A52]" aria-hidden="true" />
            )}
          </button>
        </header>

        {/* Main View */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 pb-24 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (60px) — Keeps combined mobile sticky height <= 15% of 844px */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] grid grid-cols-5 items-center border-t border-slate-200 dark:border-[#1D2847] bg-white/95 dark:bg-[#0B1122]/95 backdrop-blur-md"
      >
        {primaryMobileItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors ${
                isActive
                  ? 'text-[#1B2A52] dark:text-[#D4AF6A]'
                  : 'text-slate-500 dark:text-[#8E99B3]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-medium truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          aria-expanded={moreOpen}
          className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors ${
            overflowMobileItems.some((i) => i.id === activeSection)
              ? 'text-[#1B2A52] dark:text-[#D4AF6A]'
              : 'text-slate-500 dark:text-[#8E99B3]'
          }`}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] font-medium truncate max-w-full">
            {strings.nav.more}
          </span>
        </button>
      </nav>

      {/* Mobile Overflow Navigation Sheet */}
      {moreOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setMoreOpen(false)}
        >
          <div
            role="dialog"
            aria-label="More sections"
            className="rounded-t-2xl bg-white dark:bg-[#0D1428] border-t border-slate-200 dark:border-[#243052] p-5 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-lg font-semibold">
                {strings.appName}
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label={strings.common.close}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#192442]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {overflowMobileItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-3 min-h-[48px] px-4 py-3 rounded-xl text-sm font-medium border transition-colors ${
                      isActive
                        ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A]/15 dark:text-[#E8D0A0] dark:border-[#D4AF6A]/40'
                        : 'border-slate-200 dark:border-[#1F2B4D] text-slate-700 dark:text-[#CBD3E6]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                onOpenGreeting();
              }}
              className="mt-4 w-full min-h-[44px] rounded-xl text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18]"
            >
              {strings.common.openGreeting}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
