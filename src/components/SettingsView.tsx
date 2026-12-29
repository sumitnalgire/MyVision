import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  FileText,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { UIStrings } from '../data/uiStrings';
import { AppState, LanguageCode, ThemeMode } from '../types';
import { validateImportedBackup } from '../utils/calculations';
import { exportGoalPlannerPdf, exportJsonBackup } from '../utils/exportUtils';

interface SettingsViewProps {
  state: AppState;
  strings: UIStrings;
  onChangeLanguage: (code: LanguageCode) => void;
  onChangeTheme: (theme: ThemeMode) => void;
  onImportState: (imported: AppState) => void;
  onDeleteAllData: () => void;
  onReplayGreeting: () => void;
}

export function SettingsView({
  state,
  strings,
  onChangeLanguage,
  onChangeTheme,
  onImportState,
  onDeleteAllData,
  onReplayGreeting,
}: SettingsViewProps) {
  const [importStatus, setImportStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const valid = validateImportedBackup(parsed);
      if (!valid) {
        setImportStatus({ type: 'err', msg: strings.settings.importError });
        return;
      }
      onImportState(valid);
      setImportStatus({ type: 'ok', msg: strings.settings.importSuccess });
    } catch {
      setImportStatus({ type: 'err', msg: strings.settings.importError });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-8 animate-gentle-rise max-w-4xl">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          {strings.settings.heading}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8]">
          {strings.settings.subheading}
        </p>
      </div>

      {/* Language */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-display text-xl font-semibold">
            {strings.settings.languageSection}
          </h2>
          <button
            type="button"
            onClick={onReplayGreeting}
            className="text-xs font-medium text-[#8C6825] dark:text-[#D4AF6A] hover:underline"
          >
            {strings.settings.replayGreeting}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {LANGUAGES.map((lang) => {
            const active = state.preferences.language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onChangeLanguage(lang.code)}
                className={`flex flex-col items-start min-h-[64px] p-3 rounded-xl border text-left transition-colors ${
                  active
                    ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A]/15 dark:text-[#E8D0A0] dark:border-[#D4AF6A]'
                    : 'border-slate-200 dark:border-[#243052] hover:border-[#D4AF6A]'
                }`}
              >
                <div className="w-full flex items-center justify-between gap-1">
                  <span className="text-sm font-semibold">{lang.nativeName}</span>
                  {active && <Check className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" aria-hidden="true" />}
                </div>
                <span className={`text-[11px] mt-1 ${active ? 'text-[#E8D0A0]' : 'text-slate-500 dark:text-[#8E99B3]'}`}>
                  {lang.englishName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Appearance */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6">
        <h2 className="font-display text-xl font-semibold mb-4">
          {strings.settings.appearanceSection}
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl text-sm font-medium border transition-colors ${
              state.preferences.theme === 'dark'
                ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A] dark:text-[#070B18] dark:border-[#D4AF6A]'
                : 'border-slate-200 dark:border-[#243052]'
            }`}
          >
            <Moon className="w-4 h-4" aria-hidden="true" />
            <span>{strings.common.darkMode}</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl text-sm font-medium border transition-colors ${
              state.preferences.theme === 'light'
                ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A] dark:text-[#070B18] dark:border-[#D4AF6A]'
                : 'border-slate-200 dark:border-[#243052]'
            }`}
          >
            <Sun className="w-4 h-4" aria-hidden="true" />
            <span>{strings.common.lightMode}</span>
          </button>
        </div>
      </section>

      {/* Backup & Export */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold">
          {strings.settings.backupSection}
        </h2>
        <p className="text-sm text-slate-600 dark:text-[#A8B2C8] leading-relaxed">
          {strings.settings.backupDescription}
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => exportJsonBackup(state)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{strings.common.exportJson}</span>
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-[#243052] hover:border-[#D4AF6A]"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{strings.common.importJson}</span>
          </button>

          <button
            type="button"
            onClick={() => exportGoalPlannerPdf(state, strings)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border border-slate-200 dark:border-[#243052] hover:border-[#D4AF6A]"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>{strings.monthly.downloadPlannerPdf}</span>
          </button>
        </div>

        {importStatus && (
          <p
            role="status"
            className={`text-sm ${
              importStatus.type === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
            }`}
          >
            {importStatus.msg}
          </p>
        )}

        <p className="text-xs text-slate-500 dark:text-[#8E99B3]">
          {strings.settings.browserStorageWarning}
        </p>
      </section>

      {/* Privacy & Security */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#8C6825] dark:text-[#D4AF6A]" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold">
            {strings.settings.privacySection}
          </h2>
        </div>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-[#B4BED4] leading-relaxed list-disc pl-5">
          {strings.settings.privacyBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>

      {/* Delete My Data */}
      <section className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-[#0D1428] p-5 sm:p-6 space-y-3">
        <h2 className="font-display text-xl font-semibold text-rose-600 dark:text-rose-400">
          {strings.settings.clearDataSection}
        </h2>
        <p className="text-sm text-slate-600 dark:text-[#A8B2C8]">
          {strings.settings.clearDataDesc}
        </p>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700 transition-colors"
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
          <span>{strings.settings.deleteAllBtn}</span>
        </button>
      </section>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-confirm-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-[#243052] bg-white dark:bg-[#0D1428] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="delete-confirm-title" className="font-display text-xl font-bold">
              {strings.settings.confirmDeleteTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-[#A8B2C8] leading-relaxed">
              {strings.settings.confirmDeleteBody}
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-[42px] px-4 rounded-xl text-sm font-medium border border-slate-200 dark:border-[#243052]"
              >
                {strings.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onDeleteAllData();
                }}
                className="min-h-[42px] px-4 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700"
              >
                {strings.settings.confirmDeleteAction}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
