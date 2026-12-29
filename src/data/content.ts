import {
  AppState,
  DailyQuote,
  HobbyId,
  InterestField,
  VisionCategory,
} from '../types';

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_2027_nightsky_1798553848752.jpg';

export interface ImagePreset {
  id: string;
  label: string;
  category: VisionCategory;
  url: string;
}

export const VISION_IMAGE_PRESETS: ImagePreset[] = [
  {
    id: 'career',
    label: 'Evening Study',
    category: 'career',
    url: '/src/assets/images/vision_career_1798553850320.jpg',
  },
  {
    id: 'wellness',
    label: 'Dawn Trail',
    category: 'health',
    url: '/src/assets/images/vision_wellness_1798553851956.jpg',
  },
  {
    id: 'travel',
    label: 'Coastal Horizon',
    category: 'travel',
    url: '/src/assets/images/vision_travel_1798553852479.jpg',
  },
  {
    id: 'creativity',
    label: 'Creative Desk',
    category: 'creativity',
    url: '/src/assets/images/vision_creativity_1798553851349.jpg',
  },
  {
    id: 'nightsky',
    label: 'Alpine Twilight',
    category: 'growth',
    url: HERO_BANNER_IMAGE,
  },
];

export const CATEGORY_GRADIENTS: Record<VisionCategory, string> = {
  career: 'from-[#162447] via-[#1F3461] to-[#2B2E5C]',
  health: 'from-[#12263A] via-[#1D3E4E] to-[#233252]',
  finance: 'from-[#1F1C2E] via-[#2F2B47] to-[#4A3B23]',
  family: 'from-[#2A1F3D] via-[#3A2848] to-[#1D2542]',
  travel: 'from-[#0E213D] via-[#193A5E] to-[#2C3E63]',
  growth: 'from-[#171A36] via-[#262552] to-[#3B305C]',
  creativity: 'from-[#231B36] via-[#35264A] to-[#473729]',
  other: 'from-[#141D35] via-[#1E2A4A] to-[#2D3A5C]',
};

export interface ChallengeDefinition {
  id: string;
  title: string;
  description: string;
  targetCount: number;
  unit: string;
}

export const CHALLENGE_DEFINITIONS: ChallengeDefinition[] = [
  {
    id: 'read-12-books',
    title: 'Read 12 books in 2027',
    description: 'One thoughtful book each month across biography, science, fiction, or skill mastery.',
    targetCount: 12,
    unit: 'books',
  },
  {
    id: 'new-skill-monthly',
    title: 'Learn one new skill every month',
    description: 'Pick a practical micro-skill each month and complete a small real-world project with it.',
    targetCount: 12,
    unit: 'skills',
  },
  {
    id: 'exercise-regularly',
    title: 'Exercise regularly',
    description: 'Aim for at least 150 focused movement sessions throughout 2027—walks, strength, yoga, or sports.',
    targetCount: 150,
    unit: 'sessions',
  },
  {
    id: 'communication-skills',
    title: 'Improve communication skills',
    description: 'Practice speaking clearly, active listening, or structured writing every week.',
    targetCount: 52,
    unit: 'weeks',
  },
  {
    id: 'save-consistently',
    title: 'Save money consistently',
    description: 'Set aside a planned amount every single month to build lasting financial peace.',
    targetCount: 12,
    unit: 'months',
  },
  {
    id: 'reduce-screen-time',
    title: 'Reduce unnecessary screen time',
    description: 'Log screen-free evenings or digital sunset days to protect your focus and sleep.',
    targetCount: 100,
    unit: 'days',
  },
  {
    id: 'personal-project',
    title: 'Complete a personal project',
    description: 'Break one meaningful portfolio, home, community, or creative project into 10 milestones.',
    targetCount: 10,
    unit: 'milestones',
  },
  {
    id: 'try-something-new',
    title: 'Try something new every month',
    description: 'Step outside routine once a month—a dish, route, workshop, book genre, or sport.',
    targetCount: 12,
    unit: 'experiences',
  },
];

export const DAILY_QUOTES: DailyQuote[] = [
  {
    id: 'q1',
    quote: 'Small promises kept daily build the confidence that big resolutions only imagine.',
    author: 'My2027Vision Reflection',
    tip: 'Write down your single most important task before checking messages each morning.',
    task: 'Block 25 uninterrupted minutes today for your top monthly goal.',
    reminder: 'Steady progress always beats exhausted perfection.',
  },
  {
    id: 'q2',
    quote: 'Clarity comes from taking the first quiet step, not from waiting until every doubt disappears.',
    author: 'My2027Vision Reflection',
    tip: 'Break intimidating goals into steps that take less than 20 minutes to start.',
    task: 'Take one small step toward a goal you have postponed this week.',
    reminder: 'You are allowed to grow at your own calm pace.',
  },
  {
    id: 'q3',
    quote: 'Protect your morning energy like a priceless resource; it shapes the tone of your entire day.',
    author: 'My2027Vision Reflection',
    tip: 'Silence non-essential notifications for the first hour after waking up.',
    task: 'Drink a glass of water and stretch for 5 minutes before opening any app.',
    reminder: 'Rest is part of the discipline, not the opposite of it.',
  },
  {
    id: 'q4',
    quote: 'A year changes dramatically when you respect your own calendar as much as you respect others.',
    author: 'My2027Vision Reflection',
    tip: 'Schedule weekly review time every Sunday evening for 15 minutes.',
    task: 'Review your active month goals and update one progress percentage.',
    reminder: 'Consistency turns ordinary weeks into extraordinary years.',
  },
  {
    id: 'q5',
    quote: 'Curiosity keeps life wide; discipline turns curiosity into craft.',
    author: 'My2027Vision Reflection',
    tip: 'Keep a simple list of ideas or books so inspiration never slips away.',
    task: 'Read 10 pages of a book or learn one fresh concept today.',
    reminder: 'Every expert once stood quietly at the very beginning.',
  },
  {
    id: 'q6',
    quote: 'Peace of mind is a form of wealth—build habits that protect both your savings and your calm.',
    author: 'My2027Vision Reflection',
    tip: 'Automate or track savings before discretionary spending each month.',
    task: 'Note one expense you can simplify or redirect toward your 2027 goal.',
    reminder: 'Gratitude keeps ambition grounded and joyful.',
  },
  {
    id: 'q7',
    quote: 'You do not need a completely different life overnight; you need one honest habit practiced well.',
    author: 'My2027Vision Reflection',
    tip: 'Pair a new habit right after an existing routine you already do reliably.',
    task: 'Share one encouraging message with a family member or close friend.',
    reminder: 'Kindness toward yourself makes long-term effort sustainable.',
  },
];

export interface DiscoveryRecommendation {
  skills: string[];
  languages: string[];
  books: string[];
  sports: string[];
  leagues: string[];
  creative: string[];
  career: string[];
  competitions: string[];
}

export const FIELD_LABELS: Record<InterestField, string> = {
  engineering: 'Engineering & Technology',
  medical: 'Medical & Healthcare',
  law: 'Law',
  business: 'Business & Management',
  arts: 'Arts & Design',
  science: 'Science & Research',
  sports: 'Sports',
  other: 'Other',
};

export const HOBBY_LABELS: Record<HobbyId, string> = {
  dancing: 'Dancing',
  singing: 'Singing',
  reading: 'Reading',
  travelling: 'Travelling',
  photography: 'Photography',
  gaming: 'Gaming',
  coding: 'Coding',
  fitness: 'Fitness',
  music: 'Music',
  sports: 'Sports',
};

export const DISCOVERY_BY_FIELD: Record<InterestField, DiscoveryRecommendation> = {
  engineering: {
    skills: ['TypeScript & modern web architecture', 'Python for data & automation', 'System design fundamentals', 'Practical Git workflows & testing'],
    languages: ['Japanese (tech & robotics ecosystem)', 'German (industrial engineering)', 'Python / Rust as programming languages'],
    books: ['Designing Data-Intensive Applications — Martin Kleppmann', 'The Pragmatic Programmer — David Thomas & Andrew Hunt', 'Atomic Habits — James Clear'],
    sports: ['Badminton for fast reflexes', 'Swimming for posture recovery', 'Bouldering for problem-solving'],
    leagues: ['FIRST Robotics Competition', 'RoboCup', 'World Chess Championship & Olympiad'],
    creative: ['Generative canvas art', 'Mechanical keyboard & desk builds', 'Hardware tinkering with Raspberry Pi'],
    career: ['Publish 3 open-source micro-tools', 'Write monthly technical learning notes', 'Mentor one junior student or peer'],
    competitions: ['Smart India Hackathon', 'Kaggle Getting Started Challenges', 'Advent of Code 2027'],
  },
  medical: {
    skills: ['Evidence-based research reading', 'Basic biostatistics & spreadsheets', 'Clear patient communication', 'Stress resilience & mindfulness'],
    languages: ['Spanish (global healthcare reach)', 'Regional language fluency for patient trust', 'Medical Latin roots'],
    books: ['Being Mortal — Atul Gawande', 'When Breath Becomes Air — Paul Kalanithi', 'Why We Sleep — Matthew Walker'],
    sports: ['Brisk morning walking & 5K running', 'Yoga & breathwork', 'Cycling'],
    leagues: ['World Athletics Championships', 'Major City Marathons', 'Pro Kabaddi & Badminton Tours'],
    creative: ['Anatomical sketching', 'Nature journaling', 'Calm acoustic music practice'],
    career: ['Attend two clinical or wellness workshops', 'Build a personal case-learning log', 'Lead a community health awareness talk'],
    competitions: ['Medical Quiz Bowls', 'Public Health Case Challenges', '100-Day Walking & Wellness Streak'],
  },
  law: {
    skills: ['Structured legal writing', 'Persuasive oral argumentation', 'Contract reading & risk summaries', 'Policy analysis & research'],
    languages: ['French (international diplomacy & law)', 'Sanskrit/Latin legal maxims', 'Clear plain-language drafting'],
    books: ['The Rule of Law — Tom Bingham', 'Thinking, Fast and Slow — Daniel Kahneman', 'Letters to a Law Student — Nicholas McBride'],
    sports: ['Tennis for strategic focus', 'Distance running', 'Chess & strategy games'],
    leagues: ['Grand Slam Tennis Tournaments', 'FIDE Grand Prix', 'Premier League'],
    creative: ['Public speaking & debate clubs', 'Essay writing', 'Historical documentary analysis'],
    career: ['Draft mock briefs on current policy topics', 'Volunteer for legal literacy camps', 'Build a concise case-summary library'],
    competitions: ['Jessup Moot Court (observer/prep)', 'National Debate Championships', 'Policy Essay Competitions'],
  },
  business: {
    skills: ['Financial literacy & cash-flow basics', 'Storytelling with clean charts', 'Negotiation & active listening', 'Project scoping & prioritization'],
    languages: ['Mandarin or Spanish (global trade)', 'Hindi/English bilingual presentation clarity'],
    books: ['The Psychology of Money — Morgan Housel', 'Good Strategy Bad Strategy — Richard Rumelt', 'Measure What Matters — John Doerr'],
    sports: ['Table tennis', 'Golf or putting practice', '5K social running clubs'],
    leagues: ['Formula 1 World Championship', 'IPL & ICC Cricket Tournaments', 'NBA'],
    creative: ['Brand packaging observation', 'Minimalist slide design', 'Podcasting & interviewing'],
    career: ['Analyze 12 real company annual reports', 'Run a small weekend side-project', 'Practice pitching an idea in 90 seconds'],
    competitions: ['Case Study Competitions', 'Startup Pitch Weekends', 'Paper Trading Portfolio Challenge'],
  },
  arts: {
    skills: ['Color harmony & typography pairing', 'Digital illustration fundamentals', 'Visual storytelling & storyboarding', 'Constructive critique habits'],
    languages: ['Italian (art & architecture heritage)', 'French (cinema & design culture)'],
    books: ['Steal Like an Artist — Austin Kleon', 'The Design of Everyday Things — Don Norman', 'Ways of Seeing — John Berger'],
    sports: ['Contemporary dance & movement', 'Trekking for visual inspiration', 'Tai chi'],
    leagues: ['Olympic Breaking & Artistic Gymnastics', 'Figure Skating Championships', 'Surfing World Tour'],
    creative: ['30-day sketchbook habit', 'Analogue-style street photography', 'Hand lettering & poster design'],
    career: ['Curate a focused 6-piece portfolio', 'Host a local mini-exhibition or online showcase', 'Collaborate with a writer or developer'],
    competitions: ['Inktober 2027', 'Adobe & Local Design Challenges', 'Short Film & Photo Contests'],
  },
  science: {
    skills: ['Experimental design & note discipline', 'Data visualization with Python/R', 'Literature review synthesis', 'Science communication for non-experts'],
    languages: ['German or Japanese (research publications)', 'R / Python for reproducible analysis'],
    books: ['A Short History of Nearly Everything — Bill Bryson', 'The Demon-Haunted World — Carl Sagan', 'Deep Work — Cal Newport'],
    sports: ['Hiking & outdoor observation', 'Swimming', 'Archery for steadiness'],
    leagues: ['Tour de France', 'World Orienteering Championships', 'FIDE Chess'],
    creative: ['Macro nature photography', 'Astronomy & stargazing logs', 'Botanical illustration'],
    career: ['Summarize 1 paper each week in 5 sentences', 'Build a clean lab/research notebook habit', 'Present at a local journal club'],
    competitions: ['NASA Space Apps Challenge', 'Citizen Science Biodiversity Counts', 'Science Communication Video Contests'],
  },
  sports: {
    skills: ['Periodized training basics', 'Mobility & injury prevention', 'Sports nutrition fundamentals', 'Video analysis of technique'],
    languages: ['Spanish (global football & athletics)', 'French (Olympic movement)'],
    books: ['Relentless — Tim Grover', 'Endure — Alex Hutchinson', 'The Inner Game of Tennis — W. Timothy Gallwey'],
    sports: ['Pickleball & badminton cross-training', 'Plyometrics & core strength', 'Open-water or lap swimming'],
    leagues: ['ICC Cricket Events & IPL', 'UEFA Champions League', 'Pro Kabaddi League & Diamond League'],
    creative: ['Sports photography', 'Tactical play analysis journaling', 'Coaching youth drills'],
    career: ['Complete a foundational coaching or first-aid course', 'Track training load & recovery weekly', 'Volunteer at a local tournament'],
    competitions: ['City Half-Marathon 2027', 'District Badminton/Football League', '90-Day Consistency Challenge'],
  },
  other: {
    skills: ['Clear writing & note-taking', 'Time blocking & weekly planning', 'Personal budgeting fundamentals', 'Public speaking basics'],
    languages: ['Explore a new regional or international language', 'Sign language fundamentals'],
    books: ['Atomic Habits — James Clear', 'Deep Work — Cal Newport', 'The Alchemist — Paulo Coelho'],
    sports: ['Daily 30-minute brisk walking', 'Badminton or volleyball', 'Home bodyweight strength'],
    leagues: ['ICC Cricket Tournaments', 'Olympic Qualifier Events', 'World Athletics Diamond League'],
    creative: ['Mindful journaling', 'Cooking seasonal recipes', 'Gardening on a balcony or windowsill'],
    career: ['Audit your strengths & values quarterly', 'Build a learning roadmap for 2027', 'Connect with two inspiring mentors'],
    competitions: ['30-Day Reading Sprint', 'Local Volunteering Drive', '12-Book Annual Challenge'],
  },
};

export const HOBBY_SUGGESTIONS: Record<HobbyId, { tip: string; challenge: string }> = {
  dancing: { tip: 'Try one beginner choreography class a week for rhythm and joyful cardio.', challenge: 'Learn 3 new dance routines in 2027.' },
  singing: { tip: 'Practice 10 minutes of gentle breathing and vocal warm-ups daily.', challenge: 'Record a clean 1-minute vocal cover each quarter.' },
  reading: { tip: 'Keep a book next to your bed instead of your phone for effortless pages.', challenge: 'Finish 12 books across 4 different genres.' },
  travelling: { tip: 'Mix one weekend nearby exploration every quarter with a bigger planned trip.', challenge: 'Visit 4 places you have never seen before.' },
  photography: { tip: 'Shoot during golden hour using one focal length to train your eye.', challenge: 'Create a 12-photo visual diary of 2027.' },
  gaming: { tip: 'Balance play with strategy review or try building a small game prototype.', challenge: 'Complete one thoughtful story game or join a friendly tournament.' },
  coding: { tip: 'Build tiny tools that solve real daily annoyances rather than watching endless tutorials.', challenge: 'Ship 4 small working web apps this year.' },
  fitness: { tip: 'Consistency at 70% intensity beats occasional burnout workouts.', challenge: 'Log 150 movement sessions across 2027.' },
  music: { tip: 'Slow deliberate practice of 15 minutes daily builds muscle memory rapidly.', challenge: 'Master 6 complete songs on your instrument.' },
  sports: { tip: 'Pair matches with simple mobility drills to stay agile and injury-free.', challenge: 'Play at least 2 friendly matches every month.' },
};

export function createDefaultState(): AppState {
  const nowIso = new Date().toISOString();
  return {
    version: 1,
    preferences: {
      language: 'en',
      languageSelected: false,
      greetingSeen: false,
      theme: 'dark',
      boardTitle: 'My 2027 Vision Board',
      selectedField: 'engineering',
      selectedHobbies: ['reading', 'fitness', 'coding'],
    },
    visionItems: [
      {
        id: 'v-career',
        title: 'Grow into a stronger, calmer builder',
        category: 'career',
        milestone: 'Lead one meaningful project by August 2027',
        quote: 'Craft grows quietly through consistent daily effort.',
        imageUrl: VISION_IMAGE_PRESETS[0].url,
        createdAt: nowIso,
      },
      {
        id: 'v-health',
        title: 'Build sustainable morning fitness',
        category: 'health',
        milestone: 'Complete 150 active sessions & first 10K walk/run',
        quote: 'Strong mornings shape peaceful evenings.',
        imageUrl: VISION_IMAGE_PRESETS[1].url,
        createdAt: nowIso,
      },
      {
        id: 'v-travel',
        title: 'Explore the coast with unhurried curiosity',
        category: 'travel',
        milestone: 'Take one restorative coastal trip in autumn 2027',
        quote: 'Leave room for horizons you have not met yet.',
        imageUrl: VISION_IMAGE_PRESETS[2].url,
        createdAt: nowIso,
      },
      {
        id: 'v-finance',
        title: 'Strengthen emergency savings & clarity',
        category: 'finance',
        milestone: 'Save consistently for all 12 months of 2027',
        quote: 'Peace of mind is the quietest form of wealth.',
        imageUrl: '',
        createdAt: nowIso,
      },
    ],
    monthlyGoals: [
      {
        id: 'm-1',
        month: 0,
        title: 'Establish a 30-minute morning walk routine',
        deadline: '2027-01-31',
        progress: 60,
        completed: false,
      },
      {
        id: 'm-2',
        month: 0,
        title: 'Organize 2027 reading list & pick Book #1',
        deadline: '2027-01-12',
        progress: 100,
        completed: true,
      },
      {
        id: 'm-3',
        month: 1,
        title: 'Set up monthly budget & automated savings',
        deadline: '2027-02-15',
        progress: 40,
        completed: false,
      },
      {
        id: 'm-4',
        month: 2,
        title: 'Finish first practical skill mini-project',
        deadline: '2027-03-28',
        progress: 25,
        completed: false,
      },
    ],
    longTermGoals: [
      {
        id: 'lt-1',
        horizon: '1year',
        title: 'Complete 12 books & build a personal portfolio',
        description: 'Document key lessons and publish meaningful work by December 2027.',
        targetDate: '2027-12-31',
        category: 'career',
        progress: 30,
      },
      {
        id: 'lt-2',
        horizon: '3year',
        title: 'Achieve strong financial independence buffer',
        description: 'Maintain consistent monthly savings and learn long-term investing basics.',
        targetDate: '2029-12-31',
        category: 'finance',
        progress: 20,
      },
      {
        id: 'lt-3',
        horizon: '5year',
        title: 'Design a balanced, healthy life of deep craft',
        description: 'Work on meaningful problems while staying closely connected with family and nature.',
        targetDate: '2031-12-31',
        category: 'growth',
        progress: 15,
      },
    ],
    challenges: CHALLENGE_DEFINITIONS.map((c, idx) => ({
      id: c.id,
      selected: idx < 3,
      progress: idx === 0 ? 8 : idx === 1 ? 8 : idx === 2 ? 4 : 0,
      currentCount: idx === 0 ? 1 : idx === 1 ? 1 : idx === 2 ? 6 : 0,
      targetCount: c.targetCount,
    })),
    bucketList: [
      {
        id: 'b-1',
        title: 'Watch sunrise from a quiet hill or coastline',
        category: 'Travel',
        completed: false,
        targetSeason: 'Spring 2027',
      },
      {
        id: 'b-2',
        title: 'Learn to greet and hold a basic conversation in a new language',
        category: 'Learning',
        completed: false,
        targetSeason: 'Summer 2027',
      },
      {
        id: 'b-3',
        title: 'Finish reading a classic book cover to cover',
        category: 'Reading',
        completed: true,
        targetSeason: 'January 2027',
      },
      {
        id: 'b-4',
        title: 'Build and share one useful personal project',
        category: 'Creativity',
        completed: false,
        targetSeason: 'Autumn 2027',
      },
    ],
    favoriteQuoteIds: ['q1'],
    letter: {
      mindset: '',
      dreams: '',
      expectations: '',
      promises: '',
      achievements: '',
      updatedAt: '',
    },
    lastSavedAt: nowIso,
  };
}
