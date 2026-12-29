import { ArrowRight, Check, Globe } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/content';
import { LANGUAGES } from '../data/languages';
import { getStrings } from '../data/uiStrings';
import { LanguageCode } from '../types';

interface LanguageSelectorProps {
  selectedLanguage: LanguageCode;
  onSelect: (code: LanguageCode) => void;
  onContinue: () => void;
}

export function LanguageSelector({
  selectedLanguage,
  onSelect,
  onContinue,
}: LanguageSelectorProps) {
  const strings = getStrings(selectedLanguage);

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-[#F6F7FB] dark:bg-[#070B18] text-[#0F172A] dark:text-[#F4F1EA] overflow-hidden">
      {/* Subtle atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={HERO_BANNER_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-15 dark:opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F6F7FB]/80 via-[#F6F7FB]/90 to-[#F6F7FB] dark:from-[#070B18]/75 dark:via-[#070B18]/85 dark:to-[#070B18]" />
        <div className="animate-soft-glow absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full bg-[#D4AF6A]/15 blur-3xl" />
      </div>

      <main className="relative z-10 w-full max-w-4xl animate-gentle-rise">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8C6825] dark:text-[#D4AF6A] mb-4">
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>2027 · {strings.tagline}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">
            {strings.chooseLanguageTitle}
          </h1>
          <p className="max-w-xl mx-auto text-base sm:text-lg text-slate-600 dark:text-[#A8B2C8] leading-relaxed">
            {strings.chooseLanguageSubtitle}
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Select preferred language"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-10"
        >
          {LANGUAGES.map((lang) => {
            const isActive = lang.code === selectedLanguage;
            return (
              <button
                key={lang.code}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => onSelect(lang.code)}
                className={`group relative flex flex-col items-start justify-between text-left min-h-[84px] p-4 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] ${
                  isActive
                    ? 'bg-[#1B2A52] text-[#F4F1EA] border-[#9A742B] dark:bg-[#162140] dark:border-[#D4AF6A] shadow-lg shadow-[#D4AF6A]/10'
                    : 'bg-white/90 dark:bg-[#0D1428]/85 text-[#0F172A] dark:text-[#F4F1EA] border-slate-200 dark:border-[#243052] hover:border-[#9A742B]/60 dark:hover:border-[#D4AF6A]/60'
                }`}
              >
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="text-lg font-semibold leading-tight">
                    {lang.nativeName}
                  </span>
                  {isActive && (
                    <Check
                      className="w-4 h-4 shrink-0 text-[#D4AF6A]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <span
                  className={`text-xs mt-2 ${
                    isActive
                      ? 'text-[#E8D0A0]'
                      : 'text-slate-500 dark:text-[#8E99B3]'
                  }`}
                >
                  {lang.englishName}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-xl font-semibold text-sm sm:text-base bg-[#1B2A52] text-white hover:bg-[#24376A] dark:bg-[#D4AF6A] dark:text-[#070B18] dark:hover:bg-[#E8D0A0] transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap"
          >
            <span>{strings.continueBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <p className="text-xs text-slate-500 dark:text-[#8A94AF]">
            {strings.common.localOnlyBadge} · No account required
          </p>
        </div>
      </main>
    </div>
  );
}
