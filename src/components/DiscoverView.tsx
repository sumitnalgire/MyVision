import {
  DISCOVERY_BY_FIELD,
  FIELD_LABELS,
  HOBBY_LABELS,
  HOBBY_SUGGESTIONS,
} from '../data/content';
import { UIStrings } from '../data/uiStrings';
import { HobbyId, InterestField } from '../types';

interface DiscoverViewProps {
  selectedField: InterestField;
  selectedHobbies: HobbyId[];
  strings: UIStrings;
  onSelectField: (field: InterestField) => void;
  onToggleHobby: (hobby: HobbyId) => void;
}

const FIELDS: InterestField[] = [
  'engineering',
  'medical',
  'law',
  'business',
  'arts',
  'science',
  'sports',
  'other',
];

const HOBBIES: HobbyId[] = [
  'dancing',
  'singing',
  'reading',
  'travelling',
  'photography',
  'gaming',
  'coding',
  'fitness',
  'music',
  'sports',
];

export function DiscoverView({
  selectedField,
  selectedHobbies,
  strings,
  onSelectField,
  onToggleHobby,
}: DiscoverViewProps) {
  const rec = DISCOVERY_BY_FIELD[selectedField];

  const groups: { title: string; items: string[] }[] = [
    { title: strings.discover.skillsTitle, items: rec.skills },
    { title: strings.discover.languagesTitle, items: rec.languages },
    { title: strings.discover.booksTitle, items: rec.books },
    { title: strings.discover.sportsTitle, items: rec.sports },
    { title: strings.discover.leaguesTitle, items: rec.leagues },
    { title: strings.discover.creativeTitle, items: rec.creative },
    { title: strings.discover.careerTitle, items: rec.career },
    { title: strings.discover.competitionsTitle, items: rec.competitions },
  ];

  return (
    <div className="space-y-8 animate-gentle-rise">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          {strings.discover.heading}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#A8B2C8] max-w-2xl">
          {strings.discover.subheading}
        </p>
      </div>

      {/* Selector Panel */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 sm:p-6 space-y-6">
        <div>
          <h2 className="text-sm font-semibold mb-3">{strings.discover.fieldQuestion}</h2>
          <div className="flex flex-wrap gap-2">
            {FIELDS.map((field) => {
              const active = field === selectedField;
              return (
                <button
                  key={field}
                  type="button"
                  onClick={() => onSelectField(field)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    active
                      ? 'bg-[#1B2A52] text-white border-[#1B2A52] dark:bg-[#D4AF6A] dark:text-[#070B18] dark:border-[#D4AF6A]'
                      : 'border-slate-200 dark:border-[#243052] text-slate-600 dark:text-[#A8B2C8] hover:border-[#D4AF6A]'
                  }`}
                >
                  {FIELD_LABELS[field]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 dark:border-[#1D2847]">
          <h2 className="text-sm font-semibold mb-3">{strings.discover.hobbiesQuestion}</h2>
          <div className="flex flex-wrap gap-2">
            {HOBBIES.map((hobby) => {
              const active = selectedHobbies.includes(hobby);
              return (
                <button
                  key={hobby}
                  type="button"
                  onClick={() => onToggleHobby(hobby)}
                  aria-pressed={active}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#8B7BC8]/20 text-[#1B2A52] border-[#8B7BC8] dark:text-[#E8D0A0] dark:border-[#8B7BC8]'
                      : 'border-slate-200 dark:border-[#243052] text-slate-600 dark:text-[#A8B2C8] hover:border-[#8B7BC8]/60'
                  }`}
                >
                  {HOBBY_LABELS[hobby]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold">
          {strings.discover.recommendationsTitle} · {FIELD_LABELS[selectedField]}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groups.map((group) => (
            <article
              key={group.title}
              className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5"
            >
              <h3 className="text-sm font-semibold text-[#8C6825] dark:text-[#D4AF6A] mb-3">
                {group.title}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-[#CBD3E6]">
                {group.items.map((item) => (
                  <li key={item} className="leading-relaxed pb-2 border-b border-slate-100 dark:border-[#192442] last:border-b-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Hobby-specific Ideas */}
      {selectedHobbies.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold">
            Hobby Starter Ideas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedHobbies.map((hobby) => {
              const info = HOBBY_SUGGESTIONS[hobby];
              return (
                <div
                  key={hobby}
                  className="rounded-xl border border-slate-200 dark:border-[#1D2847] bg-white dark:bg-[#0D1428] p-5 space-y-2"
                >
                  <div className="text-sm font-semibold text-[#8B7BC8]">
                    {HOBBY_LABELS[hobby]}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-[#B4BED4] leading-relaxed">
                    {info.tip}
                  </p>
                  <p className="text-xs text-[#8C6825] dark:text-[#D4AF6A] pt-2 border-t border-slate-100 dark:border-[#192442]">
                    {info.challenge}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
