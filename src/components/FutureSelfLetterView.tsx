import { Download, FileText } from 'lucide-react';
import { UIStrings } from '../data/uiStrings';
import { FutureSelfLetter } from '../types';
import { exportLetterPdf, exportLetterTxt } from '../utils/exportUtils';

interface FutureSelfLetterViewProps {
  letter: FutureSelfLetter;
  strings: UIStrings;
  onChangeLetter: (letter: FutureSelfLetter) => void;
}

export function FutureSelfLetterView({
  letter,
  strings,
  onChangeLetter,
}: FutureSelfLetterViewProps) {
  const fields: {
    key: keyof Omit<FutureSelfLetter, 'updatedAt'>;
    label: string;
    placeholder: string;
  }[] = [
    {
      key: 'mindset',
      label: strings.letter.mindsetLabel,
      placeholder: strings.letter.mindsetPlaceholder,
    },
    {
      key: 'dreams',
      label: strings.letter.dreamsLabel,
      placeholder: strings.letter.dreamsPlaceholder,
    },
    {
      key: 'expectations',
      label: strings.letter.expectationsLabel,
      placeholder: strings.letter.expectationsPlaceholder,
    },
    {
      key: 'promises',
      label: strings.letter.promisesLabel,
      placeholder: strings.letter.promisesPlaceholder,
    },
    {
      key: 'achievements',
      label: strings.letter.achievementsLabel,
      placeholder: strings.letter.achievementsPlaceholder,
    },
  ];

  const handleChange = (
    key: keyof Omit<FutureSelfLetter, 'updatedAt'>,
    value: string
  ) => {
    onChangeLetter({
      ...letter,
      [key]: value,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-8 animate-gentle-rise">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {strings.letter.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
            {strings.letter.subheading}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => exportLetterTxt(letter, strings)}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-[#243052] bg-white dark:bg-[#0D1428] hover:border-[#D4AF6A] whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{strings.common.exportTxt}</span>
          </button>
          <button
            type="button"
            onClick={() => exportLetterPdf(letter, strings)}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold bg-[#1B2A52] text-white dark:bg-[#D4AF6A] dark:text-[#070B18] hover:opacity-90 whitespace-nowrap"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>{strings.common.exportPdf}</span>
          </button>
        </div>
      </div>

      <div className="max-w-3xl rounded-2xl border border-slate-200 dark:border-[#223057] bg-white dark:bg-[#0D1428] p-6 sm:p-9 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-[#1D2847] text-xs text-slate-500 dark:text-[#8E99B3]">
          <span>{strings.letter.noAccountNotice}</span>
          {letter.updatedAt && (
            <span className="tabular-nums">
              {strings.letter.lastUpdated}: {new Date(letter.updatedAt).toLocaleString()}
            </span>
          )}
        </div>

        <div className="font-display italic text-lg text-[#8C6825] dark:text-[#D4AF6A]">
          Dear Future Me (December 2027),
        </div>

        {fields.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={`letter-${field.key}`}
              className="block text-sm font-semibold mb-2"
            >
              {field.label}
            </label>
            <textarea
              id={`letter-${field.key}`}
              rows={4}
              value={letter[field.key]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-[#243052] bg-slate-50 dark:bg-[#070B18] text-sm sm:text-base leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] resize-y"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
