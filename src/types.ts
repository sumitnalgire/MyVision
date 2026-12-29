export type LanguageCode =
  | 'en'
  | 'hi'
  | 'mr'
  | 'gu'
  | 'pa'
  | 'te'
  | 'kn'
  | 'ta'
  | 'ml'
  | 'bho';

export type NavSection =
  | 'home'
  | 'vision'
  | 'monthly'
  | 'longterm'
  | 'discover'
  | 'challenges'
  | 'bucket'
  | 'letter'
  | 'settings';

export type ThemeMode = 'dark' | 'light';

export type VisionCategory =
  | 'career'
  | 'health'
  | 'finance'
  | 'family'
  | 'travel'
  | 'growth'
  | 'creativity'
  | 'other';

export type LongTermHorizon = '1year' | '3year' | '5year';

export type InterestField =
  | 'engineering'
  | 'medical'
  | 'law'
  | 'business'
  | 'arts'
  | 'science'
  | 'sports'
  | 'other';

export type HobbyId =
  | 'dancing'
  | 'singing'
  | 'reading'
  | 'travelling'
  | 'photography'
  | 'gaming'
  | 'coding'
  | 'fitness'
  | 'music'
  | 'sports';

export interface VisionItem {
  id: string;
  title: string;
  category: VisionCategory;
  milestone: string;
  quote: string;
  imageUrl: string; // Local preset asset URL, custom dataURL, or empty for gradient card
  createdAt: string;
}

export interface MonthlyGoal {
  id: string;
  month: number; // 0 (Jan) to 11 (Dec)
  title: string;
  deadline: string; // YYYY-MM-DD
  progress: number; // 0 to 100
  completed: boolean;
  notes?: string;
}

export interface LongTermGoal {
  id: string;
  horizon: LongTermHorizon;
  title: string;
  description: string;
  targetDate: string;
  category: VisionCategory;
  progress: number; // 0 to 100
}

export interface ChallengeProgress {
  id: string;
  selected: boolean;
  progress: number; // 0 to 100
  currentCount: number;
  targetCount: number;
}

export interface BucketListItem {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  targetSeason?: string;
}

export interface DailyQuote {
  id: string;
  quote: string;
  author: string;
  tip: string;
  task: string;
  reminder: string;
}

export interface FutureSelfLetter {
  mindset: string;
  dreams: string;
  expectations: string;
  promises: string;
  achievements: string;
  updatedAt: string;
}

export interface AppPreferences {
  language: LanguageCode;
  languageSelected: boolean;
  greetingSeen: boolean;
  theme: ThemeMode;
  boardTitle: string;
  selectedField: InterestField;
  selectedHobbies: HobbyId[];
}

export interface AppState {
  version: number;
  preferences: AppPreferences;
  visionItems: VisionItem[];
  monthlyGoals: MonthlyGoal[];
  longTermGoals: LongTermGoal[];
  challenges: ChallengeProgress[];
  bucketList: BucketListItem[];
  favoriteQuoteIds: string[];
  letter: FutureSelfLetter;
  lastSavedAt: string;
}
