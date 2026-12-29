import { LanguageCode } from '../types';

export interface UIStrings {
  appName: string;
  tagline: string;
  chooseLanguageTitle: string;
  chooseLanguageSubtitle: string;
  continueBtn: string;
  enterDashboard: string;
  nextWish: string;
  wishLabel: string;
  playAudio: string;
  pauseAudio: string;
  resumeAudio: string;
  stopAudio: string;
  replayAudio: string;
  voiceFallbackNotice: string;
  voiceUnsupportedNotice: string;
  nav: {
    home: string;
    vision: string;
    monthly: string;
    longterm: string;
    discover: string;
    challenges: string;
    bucket: string;
    letter: string;
    settings: string;
    more: string;
  };
  common: {
    save: string;
    saved: string;
    add: string;
    edit: string;
    delete: string;
    cancel: string;
    close: string;
    completed: string;
    pending: string;
    all: string;
    progress: string;
    category: string;
    deadline: string;
    title: string;
    description: string;
    targetDate: string;
    exportPng: string;
    exportPdf: string;
    exportTxt: string;
    exportJson: string;
    importJson: string;
    emptyStateTitle: string;
    localOnlyBadge: string;
    openGreeting: string;
    darkMode: string;
    lightMode: string;
  };
  months: string[];
  home: {
    welcomeHeading: string;
    welcomeSub: string;
    languageLabel: string;
    totalGoals: string;
    completedGoals: string;
    overallProgress: string;
    bucketCompleted: string;
    dailyMotivation: string;
    productivityTip: string;
    actionableTask: string;
    positiveReminder: string;
    saveFavorite: string;
    savedFavorite: string;
    quickAccess: string;
    savedQuotesTitle: string;
    noFavoritesYet: string;
    nextQuote: string;
  };
  categories: {
    career: string;
    health: string;
    finance: string;
    family: string;
    travel: string;
    growth: string;
    creativity: string;
    other: string;
  };
  vision: {
    heading: string;
    subheading: string;
    boardTitleLabel: string;
    addGoalTitle: string;
    goalPlaceholder: string;
    milestonePlaceholder: string;
    quotePlaceholder: string;
    chooseImage: string;
    uploadImage: string;
    gradientOnly: string;
    addToBoard: string;
    previewHeading: string;
    emptyBoard: string;
    milestonesLabel: string;
    imageTooLarge: string;
  };
  monthly: {
    heading: string;
    subheading: string;
    addGoal: string;
    goalTitlePlaceholder: string;
    yearlyChartTitle: string;
    monthlySummary: string;
    emptyMonth: string;
    downloadPlannerPdf: string;
  };
  longterm: {
    heading: string;
    subheading: string;
    year1: string;
    year3: string;
    year5: string;
    addGoal: string;
    timelineTitle: string;
    chartTitle: string;
    emptyHorizon: string;
  };
  discover: {
    heading: string;
    subheading: string;
    fieldQuestion: string;
    hobbiesQuestion: string;
    recommendationsTitle: string;
    skillsTitle: string;
    languagesTitle: string;
    booksTitle: string;
    sportsTitle: string;
    leaguesTitle: string;
    creativeTitle: string;
    careerTitle: string;
    competitionsTitle: string;
  };
  challenges: {
    heading: string;
    subheading: string;
    activeChallenges: string;
    joinChallenge: string;
    leaveChallenge: string;
    increment: string;
    decrement: string;
  };
  bucket: {
    heading: string;
    subheading: string;
    addPlaceholder: string;
    seasonPlaceholder: string;
    emptyBucket: string;
  };
  letter: {
    heading: string;
    subheading: string;
    mindsetLabel: string;
    mindsetPlaceholder: string;
    dreamsLabel: string;
    dreamsPlaceholder: string;
    expectationsLabel: string;
    expectationsPlaceholder: string;
    promisesLabel: string;
    promisesPlaceholder: string;
    achievementsLabel: string;
    achievementsPlaceholder: string;
    noAccountNotice: string;
    lastUpdated: string;
  };
  settings: {
    heading: string;
    subheading: string;
    languageSection: string;
    appearanceSection: string;
    backupSection: string;
    backupDescription: string;
    importSuccess: string;
    importError: string;
    privacySection: string;
    privacyBullets: string[];
    clearDataSection: string;
    clearDataDesc: string;
    deleteAllBtn: string;
    confirmDeleteTitle: string;
    confirmDeleteBody: string;
    confirmDeleteAction: string;
    replayGreeting: string;
    browserStorageWarning: string;
  };
}

const en: UIStrings = {
  appName: 'My2027Vision',
  tagline: 'Your Year, Your Vision, Your Journey',
  chooseLanguageTitle: 'Welcome to My2027Vision',
  chooseLanguageSubtitle: 'Choose your preferred language to begin. You can change it anytime in Settings.',
  continueBtn: 'Continue',
  enterDashboard: 'Open My 2027 Dashboard',
  nextWish: 'Next Wish',
  wishLabel: 'New Year Wish',
  playAudio: 'Play Audio',
  pauseAudio: 'Pause',
  resumeAudio: 'Resume',
  stopAudio: 'Stop',
  replayAudio: 'Replay',
  voiceFallbackNotice: 'No native voice for this language was found on your device. Playing with the closest available voice.',
  voiceUnsupportedNotice: 'Text-to-speech is not supported in this browser.',
  nav: {
    home: 'Home',
    vision: 'Vision Board',
    monthly: 'Monthly Goals',
    longterm: 'Long-Term',
    discover: 'Discover',
    challenges: 'Challenges',
    bucket: 'Bucket List',
    letter: 'Future Self',
    settings: 'Settings',
    more: 'More',
  },
  common: {
    save: 'Save',
    saved: 'Saved on device',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    close: 'Close',
    completed: 'Completed',
    pending: 'Pending',
    all: 'All',
    progress: 'Progress',
    category: 'Category',
    deadline: 'Deadline',
    title: 'Title',
    description: 'Description',
    targetDate: 'Target date',
    exportPng: 'Download PNG',
    exportPdf: 'Download PDF',
    exportTxt: 'Download TXT',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    emptyStateTitle: 'Nothing here yet',
    localOnlyBadge: 'Saved locally on your device',
    openGreeting: '2027 Greeting',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
  },
  months: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
  home: {
    welcomeHeading: 'Shape your 2027 with calm focus',
    welcomeSub: 'Every small goal, honest promise, and creative dream stays private on your own device.',
    languageLabel: 'Language',
    totalGoals: 'Total Goals',
    completedGoals: 'Completed',
    overallProgress: 'Overall Progress',
    bucketCompleted: 'Bucket List Done',
    dailyMotivation: 'Daily Motivation',
    productivityTip: 'Productivity Tip',
    actionableTask: 'Small Action Today',
    positiveReminder: 'Positive Reminder',
    saveFavorite: 'Save Quote',
    savedFavorite: 'Saved',
    quickAccess: 'Quick Access',
    savedQuotesTitle: 'Favourite Quotes',
    noFavoritesYet: 'Save any daily quote to keep it here for encouragement.',
    nextQuote: 'Next Quote',
  },
  categories: {
    career: 'Career & Education',
    health: 'Health & Fitness',
    finance: 'Financial Goals',
    family: 'Family & Relationships',
    travel: 'Travel & Experiences',
    growth: 'Personal Development',
    creativity: 'Hobbies & Creativity',
    other: 'Other Goals',
  },
  vision: {
    heading: 'Personal Vision Board',
    subheading: 'Organize what you want to achieve in 2027 with images, milestones, and inspiring quotes.',
    boardTitleLabel: 'Vision Board Title',
    addGoalTitle: 'Add a Vision Goal',
    goalPlaceholder: 'What do you want to achieve in 2027?',
    milestonePlaceholder: 'Key milestone (e.g., By September 2027)',
    quotePlaceholder: 'Short inspiring quote (optional)',
    chooseImage: 'Select an image preset',
    uploadImage: 'Upload photo',
    gradientOnly: 'Minimal card',
    addToBoard: 'Add to Vision Board',
    previewHeading: 'Your 2027 Vision Board',
    emptyBoard: 'Add your first vision goal above to start building your board.',
    milestonesLabel: 'Milestone',
    imageTooLarge: 'Please choose an image smaller than 2 MB.',
  },
  monthly: {
    heading: 'Short-Term Goal Planner',
    subheading: 'Plan January to December 2027 with deadlines, completion checks, and yearly progress tracking.',
    addGoal: 'Add Monthly Goal',
    goalTitlePlaceholder: 'e.g., Complete Python foundations course',
    yearlyChartTitle: 'Yearly Completion Overview (2027)',
    monthlySummary: 'Month Summary',
    emptyMonth: 'No goals added for this month yet.',
    downloadPlannerPdf: 'Download Planner PDF',
  },
  longterm: {
    heading: 'Long-Term Goal Planner',
    subheading: 'Map out your 1-year, 3-year, and 5-year milestones with clarity.',
    year1: '1-Year Goals',
    year3: '3-Year Goals',
    year5: '5-Year Goals',
    addGoal: 'Add Long-Term Goal',
    timelineTitle: 'Multi-Year Timeline',
    chartTitle: 'Progress by Horizon',
    emptyHorizon: 'No goals in this horizon yet.',
  },
  discover: {
    heading: 'Discover Something New in 2027',
    subheading: 'Pick your field of interest and optional hobbies to explore practical, beginner-friendly ideas.',
    fieldQuestion: 'Your Field of Interest',
    hobbiesQuestion: 'Optional Hobbies',
    recommendationsTitle: 'Curated Ideas for 2027',
    skillsTitle: 'Skills & Learning Resources',
    languagesTitle: 'Languages to Explore',
    booksTitle: 'Recommended Books',
    sportsTitle: 'Sports & Active Games',
    leaguesTitle: 'Major Leagues & Tournaments',
    creativeTitle: 'Creative Hobbies to Try',
    careerTitle: 'Career Growth Activities',
    competitionsTitle: 'Competitions & Challenges',
  },
  challenges: {
    heading: '2027 Personal Challenges',
    subheading: 'Choose challenges that stretch your habits and track steady progress all year.',
    activeChallenges: 'Selected Challenges',
    joinChallenge: 'Start Challenge',
    leaveChallenge: 'Pause',
    increment: 'Add progress',
    decrement: 'Remove progress',
  },
  bucket: {
    heading: '2027 Bucket List',
    subheading: 'Capture experiences you want to try and check them off as you live them.',
    addPlaceholder: 'Add a new experience for 2027...',
    seasonPlaceholder: 'When (e.g., Summer 2027)',
    emptyBucket: 'Your bucket list is empty. Add an experience to begin.',
  },
  letter: {
    heading: 'Letter to My Future Self',
    subheading: 'Write honestly to the person you will become by the end of 2027. No account or email required.',
    mindsetLabel: 'My Current Mindset',
    mindsetPlaceholder: 'How am I feeling right now entering 2027?',
    dreamsLabel: 'My Dreams for 2027',
    dreamsPlaceholder: 'What dreams keep me inspired this year?',
    expectationsLabel: 'My Expectations',
    expectationsPlaceholder: 'What standards and kindness do I expect from myself?',
    promisesLabel: 'Promises to Myself',
    promisesPlaceholder: 'What habits and boundaries do I promise to keep?',
    achievementsLabel: 'What I Want to Achieve by December 2027',
    achievementsPlaceholder: 'By the end of 2027, I hope to look back and see...',
    noAccountNotice: 'Stored privately on this device. Never emailed or uploaded anywhere.',
    lastUpdated: 'Last saved',
  },
  settings: {
    heading: 'Settings & Privacy',
    subheading: 'Manage language, theme, local backups, and your private device storage.',
    languageSection: 'Language',
    appearanceSection: 'Appearance',
    backupSection: 'Backup & Export',
    backupDescription: 'Export your complete 2027 data as JSON anytime so you can keep a backup or restore it later.',
    importSuccess: 'Your backup was imported successfully.',
    importError: 'Could not read that file. Please select a valid My2027Vision JSON backup.',
    privacySection: 'Privacy & Security Commitment',
    privacyBullets: [
      'No accounts, logins, phone numbers, Aadhaar, date of birth, or personal IDs are ever requested.',
      'Your goals, vision board images, notes, and future-self letter stay strictly in your browser storage.',
      'No analytics, advertising trackers, or external uploads are used.',
    ],
    clearDataSection: 'Delete My Data',
    clearDataDesc: 'Permanently erase all locally saved My2027Vision records from this browser.',
    deleteAllBtn: 'Delete My Data',
    confirmDeleteTitle: 'Delete all local data?',
    confirmDeleteBody: 'This will remove your vision board, monthly and long-term goals, challenges, bucket list, saved quotes, and letter from this device. Export a JSON backup first if you want to keep a copy.',
    confirmDeleteAction: 'Yes, delete everything',
    replayGreeting: 'Replay 2027 Greeting',
    browserStorageWarning: 'Clearing your browser data or switching browsers will remove locally saved information. We recommend exporting a JSON backup regularly.',
  },
};

const hi: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'आपका वर्ष, आपका दृष्टिकोण, आपकी यात्रा',
  chooseLanguageTitle: 'My2027Vision में आपका स्वागत है',
  chooseLanguageSubtitle: 'आगे बढ़ने के लिए अपनी पसंदीदा भाषा चुनें। आप इसे कभी भी सेटिंग्स में बदल सकते हैं।',
  continueBtn: 'आगे बढ़ें',
  enterDashboard: 'मेरा 2027 डैशबोर्ड खोलें',
  nextWish: 'अगली शुभकामना',
  wishLabel: 'नव वर्ष की शुभकामना',
  playAudio: 'ऑडियो सुनें',
  pauseAudio: 'रोकें',
  resumeAudio: 'फिर चलाएँ',
  stopAudio: 'बंद करें',
  replayAudio: 'दोबारा सुनें',
  voiceFallbackNotice: 'आपके डिवाइस पर इस भाषा की मूल आवाज़ उपलब्ध नहीं है। सबसे करीबी आवाज़ में सुनाया जा रहा है।',
  voiceUnsupportedNotice: 'इस ब्राउज़र में टेक्स्ट-टू-स्पीच समर्थित नहीं है।',
  nav: {
    home: 'होम',
    vision: 'विज़न बोर्ड',
    monthly: 'मासिक लक्ष्य',
    longterm: 'दीर्घकालिक',
    discover: 'नया खोजें',
    challenges: 'चुनौतियाँ',
    bucket: 'बकेट लिस्ट',
    letter: 'भविष्य को पत्र',
    settings: 'सेटिंग्स',
    more: 'अधिक',
  },
  common: {
    ...en.common,
    save: 'सहेजें',
    saved: 'डिवाइस पर सुरक्षित',
    add: 'जोड़ें',
    edit: 'संपादित करें',
    delete: 'हटाएँ',
    cancel: 'रद्द करें',
    close: 'बंद करें',
    completed: 'पूर्ण',
    pending: 'बाकी',
    all: 'सभी',
    progress: 'प्रगति',
    category: 'श्रेणी',
    deadline: 'अंतिम तिथि',
    title: 'शीर्षक',
    description: 'विवरण',
    targetDate: 'लक्ष्य तिथि',
    exportPng: 'PNG डाउनलोड करें',
    exportPdf: 'PDF डाउनलोड करें',
    exportTxt: 'TXT डाउनलोड करें',
    exportJson: 'JSON बैकअप लें',
    importJson: 'JSON आयात करें',
    emptyStateTitle: 'अभी कुछ नहीं जोड़ा गया',
    localOnlyBadge: 'आपके डिवाइस पर सुरक्षित',
    openGreeting: '2027 शुभकामना',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
  },
  months: [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'शांत मन और स्पष्ट लक्ष्य के साथ 2027 बनाएँ',
    welcomeSub: 'आपके सभी लक्ष्य, सपने और नोट्स केवल आपके अपने डिवाइस पर सुरक्षित रहते हैं।',
    languageLabel: 'भाषा',
    totalGoals: 'कुल लक्ष्य',
    completedGoals: 'पूर्ण लक्ष्य',
    overallProgress: 'कुल प्रगति',
    bucketCompleted: 'बकेट लिस्ट पूर्ण',
    dailyMotivation: 'आज की प्रेरणा',
    productivityTip: 'उत्पादकता टिप',
    actionableTask: 'आज का छोटा कदम',
    positiveReminder: 'सकारात्मक विचार',
    saveFavorite: 'पसंदीदा में सहेजें',
    savedFavorite: 'सहेजा गया',
    quickAccess: 'त्वरित पहुंच',
    savedQuotesTitle: 'पसंदीदा उद्धरण',
    noFavoritesYet: 'किसी भी दैनिक विचार को सहेजें और यहाँ कभी भी पढ़ें।',
    nextQuote: 'अगला विचार',
  },
  categories: {
    career: 'करियर और शिक्षा',
    health: 'स्वास्थ्य और फिटनेस',
    finance: 'आर्थिक लक्ष्य',
    family: 'परिवार और रिश्ते',
    travel: 'यात्रा और अनुभव',
    growth: 'व्यक्तिगत विकास',
    creativity: 'शौक और रचनात्मकता',
    other: 'अन्य लक्ष्य',
  },
  vision: {
    ...en.vision,
    heading: 'व्यक्तिगत विज़न बोर्ड',
    subheading: 'चित्रों, पड़ावों और प्रेरक विचारों के साथ 2027 के अपने लक्ष्य सजाएँ।',
    boardTitleLabel: 'विज़न बोर्ड का शीर्षक',
    addGoalTitle: 'नया विज़न जोड़ें',
    goalPlaceholder: 'आप 2027 में क्या हासिल करना चाहते हैं?',
    milestonePlaceholder: 'मुख्य पड़ाव (जैसे: सितंबर 2027 तक)',
    quotePlaceholder: 'संक्षिप्त प्रेरक पंक्ति (वैकल्पिक)',
    chooseImage: 'चित्र चुनें',
    uploadImage: 'फ़ोटो अपलोड करें',
    gradientOnly: 'सरल कार्ड',
    addToBoard: 'बोर्ड पर जोड़ें',
    previewHeading: 'आपका 2027 विज़न बोर्ड',
    emptyBoard: 'अपना बोर्ड बनाने के लिए ऊपर पहला लक्ष्य जोड़ें।',
    milestonesLabel: 'पड़ाव',
    imageTooLarge: 'कृपया 2 MB से छोटा चित्र चुनें।',
  },
  monthly: {
    ...en.monthly,
    heading: 'मासिक लक्ष्य योजनाकार',
    subheading: 'जनवरी से दिसंबर 2027 तक के लक्ष्यों की योजना बनाएँ और प्रगति देखें।',
    addGoal: 'मासिक लक्ष्य जोड़ें',
    yearlyChartTitle: 'वार्षिक प्रगति (2027)',
    monthlySummary: 'मासिक सारांश',
    emptyMonth: 'इस महीने के लिए अभी कोई लक्ष्य नहीं है।',
    downloadPlannerPdf: 'योजना PDF डाउनलोड करें',
  },
  longterm: {
    ...en.longterm,
    heading: 'दीर्घकालिक लक्ष्य योजनाकार',
    subheading: 'अपने 1-वर्षीय, 3-वर्षीय और 5-वर्षीय लक्ष्यों की स्पष्ट रूपरेखा बनाएँ।',
    year1: '1-वर्षीय लक्ष्य',
    year3: '3-वर्षीय लक्ष्य',
    year5: '5-वर्षीय लक्ष्य',
    addGoal: 'दीर्घकालिक लक्ष्य जोड़ें',
    timelineTitle: 'बहु-वर्षीय समयरेखा',
    chartTitle: 'अवधि अनुसार प्रगति',
    emptyHorizon: 'इस अवधि में अभी कोई लक्ष्य नहीं है।',
  },
  discover: {
    ...en.discover,
    heading: '2027 में कुछ नया खोजें',
    subheading: 'अपना रुचि क्षेत्र और शौक चुनें और शुरुआत करने योग्य उपयोगी सुझाव पाएँ।',
    fieldQuestion: 'आपकी रुचि का क्षेत्र',
    hobbiesQuestion: 'वैकल्पिक शौक',
    recommendationsTitle: '2027 के लिए उपयोगी सुझाव',
  },
  challenges: {
    ...en.challenges,
    heading: '2027 व्यक्तिगत चुनौतियाँ',
    subheading: 'ऐसी चुनौतियाँ चुनें जो आपकी आदतों को बेहतर बनाएँ और प्रगति ट्रैक करें।',
    activeChallenges: 'चुनी गई चुनौतियाँ',
    joinChallenge: 'शुरू करें',
    leaveChallenge: 'रोकें',
  },
  bucket: {
    ...en.bucket,
    heading: '2027 बकेट लिस्ट',
    subheading: 'वे अनुभव लिखें जिन्हें आप 2027 में जीना चाहते हैं।',
    addPlaceholder: '2027 के लिए नया अनुभव जोड़ें...',
    emptyBucket: 'अभी कोई अनुभव नहीं जोड़ा गया है।',
  },
  letter: {
    ...en.letter,
    heading: 'भविष्य के स्वयं को पत्र',
    subheading: '2027 के अंत में अपने आने वाले स्वरूप को एक ईमानदार पत्र लिखें। किसी खाते या ईमेल की आवश्यकता नहीं।',
    mindsetLabel: 'मेरी वर्तमान सोच',
    dreamsLabel: '2027 के मेरे सपने',
    expectationsLabel: 'मेरी उम्मीदें',
    promisesLabel: 'खुद से किए वादे',
    achievementsLabel: 'दिसंबर 2027 तक मैं क्या हासिल करना चाहता हूँ',
    noAccountNotice: 'केवल आपके डिवाइस पर सुरक्षित। कहीं भी भेजा नहीं जाता।',
    lastUpdated: 'अंतिम बार सहेजा गया',
  },
  settings: {
    ...en.settings,
    heading: 'सेटिंग्स और गोपनीयता',
    subheading: 'भाषा, थीम, बैकअप और अपने डिवाइस स्टोरेज को प्रबंधित करें।',
    languageSection: 'भाषा',
    appearanceSection: 'दिखावट',
    backupSection: 'बैकअप और निर्यात',
    deleteAllBtn: 'मेरा डेटा हटाएँ',
    confirmDeleteTitle: 'क्या सभी स्थानीय डेटा हटाएँ?',
    confirmDeleteAction: 'हाँ, सब कुछ हटाएँ',
    replayGreeting: '2027 शुभकामना फिर देखें',
    browserStorageWarning: 'ब्राउज़र डेटा साफ़ करने से सहेजी गई जानकारी हट सकती है। समय-समय पर JSON बैकअप डाउनलोड करें।',
  },
};

const mr: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'तुमचे वर्ष, तुमचे स्वप्न, तुमचा प्रवास',
  chooseLanguageTitle: 'My2027Vision मध्ये स्वागत आहे',
  chooseLanguageSubtitle: 'सुरू करण्यासाठी तुमची आवडती भाषा निवडा. तुम्ही कधीही सेटिंग्जमधून ती बदलू शकता.',
  continueBtn: 'पुढे चला',
  enterDashboard: 'माझा २०२७ डॅशबोर्ड उघडा',
  nextWish: 'पुढील शुभेच्छा',
  wishLabel: 'नवीन वर्षाची शुभेच्छा',
  playAudio: 'ऑडिओ ऐका',
  pauseAudio: 'थांबा',
  resumeAudio: 'पुन्हा सुरू करा',
  stopAudio: 'बंद करा',
  replayAudio: 'पुन्हा ऐका',
  voiceFallbackNotice: 'तुमच्या डिव्हाइसवर या भाषेचा आवाज उपलब्ध नाही. जवळच्या आवाजात ऐकवले जात आहे.',
  nav: {
    home: 'होम',
    vision: 'व्हिजन बोर्ड',
    monthly: 'मासिक ध्येये',
    longterm: 'दीर्घकालीन',
    discover: 'नवे शोधा',
    challenges: 'आव्हाने',
    bucket: 'बकेट लिस्ट',
    letter: 'भविष्याला पत्र',
    settings: 'सेटिंग्ज',
    more: 'अधिक',
  },
  common: {
    ...en.common,
    save: 'जतन करा',
    saved: 'डिव्हाइसवर जतन',
    add: 'जोडा',
    edit: 'संपादित करा',
    delete: 'हटवा',
    cancel: 'रद्द करा',
    close: 'बंद करा',
    completed: 'पूर्ण',
    pending: 'बाकी',
    all: 'सर्व',
    progress: 'प्रगती',
    exportPng: 'PNG डाउनलोड',
    exportPdf: 'PDF डाउनलोड',
    exportTxt: 'TXT डाउनलोड',
    exportJson: 'JSON बॅकअप',
    importJson: 'JSON आयात',
    localOnlyBadge: 'तुमच्या डिव्हाइसवर सुरक्षित',
    openGreeting: '२०२७ शुभेच्छा',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
  },
  months: [
    'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
    'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'स्पष्ट ध्येयाने तुमचे २०२७ घडवा',
    welcomeSub: 'तुमची सर्व ध्येये, स्वप्ने आणि नोंदी फक्त तुमच्या डिव्हाइसवर सुरक्षित राहतात.',
    languageLabel: 'भाषा',
    totalGoals: 'एकूण ध्येये',
    completedGoals: 'पूर्ण ध्येये',
    overallProgress: 'एकूण प्रगती',
    bucketCompleted: 'बकेट लिस्ट पूर्ण',
    dailyMotivation: 'आजची प्रेरणा',
    productivityTip: 'कार्यक्षमता टिप',
    actionableTask: 'आजचे छोटे पाऊल',
    positiveReminder: 'सकारात्मक विचार',
    saveFavorite: 'जतन करा',
    savedFavorite: 'जतन केले',
    quickAccess: 'झटपट प्रवेश',
    savedQuotesTitle: 'आवडते विचार',
    nextQuote: 'पुढील विचार',
  },
  categories: {
    career: 'करिअर आणि शिक्षण',
    health: 'आरोग्य आणि फिटनेस',
    finance: 'आर्थिक ध्येये',
    family: 'कुटुंब आणि नातेसंबंध',
    travel: 'प्रवास आणि अनुभव',
    growth: 'वैयक्तिक विकास',
    creativity: 'छंद आणि सर्जनशीलता',
    other: 'इतर ध्येये',
  },
  vision: { ...hi.vision, heading: 'वैयक्तिक व्हिजन बोर्ड', subheading: 'चित्र, टप्पे आणि प्रेरणादायी विचारांसह २०२७ चा बोर्ड तयार करा.' },
  monthly: { ...hi.monthly, heading: 'मासिक ध्येय नियोजक', subheading: 'जानेवारी ते डिसेंबर २०२७ साठी ध्येये ठरवा आणि प्रगती पहा.' },
  longterm: { ...hi.longterm, heading: 'दीर्घकालीन ध्येय नियोजक', year1: '१-वर्ष ध्येये', year3: '३-वर्ष ध्येये', year5: '५-वर्ष ध्येये' },
  discover: { ...hi.discover, heading: '२०२७ मध्ये नवे काही शोधा' },
  challenges: { ...hi.challenges, heading: '२०२७ वैयक्तिक आव्हाने' },
  bucket: { ...hi.bucket, heading: '२०२७ बकेट लिस्ट' },
  letter: { ...hi.letter, heading: 'भविष्यातील स्वतःला पत्र' },
  settings: { ...hi.settings, heading: 'सेटिंग्ज आणि गोपनीयता', deleteAllBtn: 'माझा डेटा हटवा' },
};

const gu: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'તમારું વર્ષ, તમારું લક્ષ્ય, તમારી સફર',
  chooseLanguageTitle: 'My2027Vision માં આપનું સ્વાગત છે',
  chooseLanguageSubtitle: 'શરૂ કરવા માટે તમારી પસંદગીની ભાષા પસંદ કરો.',
  continueBtn: 'આગળ વધો',
  enterDashboard: 'મારું ૨૦૨૭ ડેશબોર્ડ ખોલો',
  nextWish: 'આગળની શુભેચ્છા',
  wishLabel: 'નવા વર્ષની શુભેચ્છા',
  playAudio: 'ઓડિયો સાંભળો',
  pauseAudio: 'થોભાવો',
  resumeAudio: 'ફરી શરૂ કરો',
  stopAudio: 'બંધ કરો',
  replayAudio: 'ફરીથી સાંભળો',
  nav: {
    home: 'હોમ',
    vision: 'વિઝન બોર્ડ',
    monthly: 'માસિક લક્ષ્ય',
    longterm: 'લાંબા ગાળાના',
    discover: 'નવું શોધો',
    challenges: 'પડકારો',
    bucket: 'બકેટ લિસ્ટ',
    letter: 'ભવિષ્યને પત્ર',
    settings: 'સેટિંગ્સ',
    more: 'વધુ',
  },
  months: [
    'જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન',
    'જુલાઈ', 'ઓગસ્ટ', 'સપ્ટેમ્બર', 'ઓક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'સ્પષ્ટ વિચારો સાથે ૨૦૨૭ને સાર્થક બનાવો',
    welcomeSub: 'તમારા બધા લક્ષ્યો અને નોંધો માત્ર તમારા ઉપકરણ પર જ સુરક્ષિત રહે છે.',
    languageLabel: 'ભાષા',
    totalGoals: 'કુલ લક્ષ્યો',
    completedGoals: 'પૂર્ણ લક્ષ્યો',
    overallProgress: 'કુલ પ્રગતિ',
    dailyMotivation: 'આજની પ્રેરણા',
    quickAccess: 'ઝડપી પ્રવેશ',
    nextQuote: 'આગળનો વિચાર',
  },
  categories: {
    career: 'કારકિર્દી અને શિક્ષણ',
    health: 'આરોગ્ય અને ફિટનેસ',
    finance: 'આર્થિક લક્ષ્યો',
    family: 'પરિવાર અને સંબંધો',
    travel: 'પ્રવાસ અને અનુભવો',
    growth: 'વ્યક્તિગત વિકાસ',
    creativity: 'શોખ અને સર્જનાત્મકતા',
    other: 'અન્ય લક્ષ્યો',
  },
};

const pa: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'ਤੁਹਾਡਾ ਸਾਲ, ਤੁਹਾਡਾ ਸੁਪਨਾ, ਤੁਹਾਡੀ ਯਾਤਰਾ',
  chooseLanguageTitle: 'My2027Vision ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
  chooseLanguageSubtitle: 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ।',
  continueBtn: 'ਅੱਗੇ ਵਧੋ',
  enterDashboard: 'ਮੇਰਾ 2027 ਡੈਸ਼ਬੋਰਡ ਖੋਲ੍ਹੋ',
  nextWish: 'ਅਗਲੀ ਵਧਾਈ',
  wishLabel: 'ਨਵੇਂ ਸਾਲ ਦੀ ਸ਼ੁਭਕਾਮਨਾ',
  playAudio: 'ਆਡੀਓ ਸੁਣੋ',
  pauseAudio: 'ਰੋਕੋ',
  resumeAudio: 'ਫਿਰ ਚਲਾਓ',
  stopAudio: 'ਬੰਦ ਕਰੋ',
  replayAudio: 'ਦੁਬਾਰਾ ਸੁਣੋ',
  nav: {
    home: 'ਹੋਮ',
    vision: 'ਵਿਜ਼ਨ ਬੋਰਡ',
    monthly: 'ਮਾਸਿਕ ਟੀਚੇ',
    longterm: 'ਲੰਬੇ ਸਮੇਂ ਦੇ',
    discover: 'ਨਵਾਂ ਖੋਜੋ',
    challenges: 'ਚੁਣੌਤੀਆਂ',
    bucket: 'ਬਕੇਟ ਲਿਸਟ',
    letter: 'ਭਵਿੱਖ ਨੂੰ ਪੱਤਰ',
    settings: 'ਸੈਟਿੰਗਜ਼',
    more: 'ਹੋਰ',
  },
  months: [
    'ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ',
    'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'ਸਾਫ਼ ਸੋਚ ਅਤੇ ਪੱਕੇ ਇਰਾਦੇ ਨਾਲ 2027 ਬਣਾਓ',
    totalGoals: 'ਕੁੱਲ ਟੀਚੇ',
    completedGoals: 'ਪੂਰੇ ਹੋਏ',
    overallProgress: 'ਕੁੱਲ ਪ੍ਰਗਤੀ',
    dailyMotivation: 'ਅੱਜ ਦੀ ਪ੍ਰੇਰਣਾ',
    nextQuote: 'ਅਗਲਾ ਵਿਚਾਰ',
  },
};

const te: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'మీ సంవత్సరం, మీ దృక్కోణం, మీ ప్రయాణం',
  chooseLanguageTitle: 'My2027Vision కు స్వాగతం',
  chooseLanguageSubtitle: 'ప్రారంభించడానికి మీకు ఇష్టమైన భాషను ఎంచుకోండి.',
  continueBtn: 'కొనసాగించండి',
  enterDashboard: 'నా 2027 డాష్‌బోర్డ్ తెరవండి',
  nextWish: 'తదుపరి శుభాకాంక్ష',
  wishLabel: 'నూతన సంవత్సర శుభాకాంక్ష',
  playAudio: 'ఆడియో వినండి',
  pauseAudio: 'పాజ్',
  resumeAudio: 'కొనసాగించు',
  stopAudio: 'ఆపు',
  replayAudio: 'మళ్లీ వినండి',
  nav: {
    home: 'హోమ్',
    vision: 'విజన్ బోర్డ్',
    monthly: 'నెలవారీ లక్ష్యాలు',
    longterm: 'దీర్ఘకాలికం',
    discover: 'కొత్తవి కనుగొనండి',
    challenges: 'సవాళ్లు',
    bucket: 'బకెట్ లిస్ట్',
    letter: 'భవిష్యత్తుకు లేఖ',
    settings: 'సెట్టింగ్‌లు',
    more: 'మరిన్ని',
  },
  months: [
    'జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్',
    'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'ప్రశాంతమైన దృష్టితో మీ 2027ని నిర్మించుకోండి',
    totalGoals: 'మొత్తం లక్ష్యాలు',
    completedGoals: 'పూర్తయినవి',
    overallProgress: 'మొత్తం పురోగతి',
    dailyMotivation: 'రోజువారీ ప్రేరణ',
  },
};

const kn: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'ನಿಮ್ಮ ವರ್ಷ, ನಿಮ್ಮ ಕನಸು, ನಿಮ್ಮ ಪ್ರಯಾಣ',
  chooseLanguageTitle: 'My2027Vision ಗೆ ಸ್ವಾಗತ',
  chooseLanguageSubtitle: 'ಆರಂಭಿಸಲು ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  continueBtn: 'ಮುಂದುವರಿಯಿರಿ',
  enterDashboard: 'ನನ್ನ 2027 ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
  nextWish: 'ಮುಂದಿನ ಶುಭಾಶಯ',
  wishLabel: 'ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯ',
  playAudio: 'ಆಡಿಯೋ ಕೇಳಿ',
  pauseAudio: 'ವಿರಾಮ',
  resumeAudio: 'ಮುಂದುವರಿಸಿ',
  stopAudio: 'ನಿಲ್ಲಿಸಿ',
  replayAudio: 'ಮತ್ತೆ ಕೇಳಿ',
  nav: {
    home: 'ಮುಖಪುಟ',
    vision: 'ವಿಷನ್ ಬೋರ್ಡ್',
    monthly: 'ಮಾಸಿಕ ಗುರಿಗಳು',
    longterm: 'ದೀರ್ಘಕಾಲೀನ',
    discover: 'ಹೊಸದು ಹುಡುಕಿ',
    challenges: 'ಸವಾಲುಗಳು',
    bucket: 'ಬಕೆಟ್ ಲಿಸ್ಟ್',
    letter: 'ಭವಿಷ್ಯಕ್ಕೆ ಪತ್ರ',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    more: 'ಇನ್ನಷ್ಟು',
  },
  months: [
    'ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್',
    'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'ಸ್ಪಷ್ಟ ಗುರಿಯೊಂದಿಗೆ ನಿಮ್ಮ 2027 ರೂಪಿಸಿಕೊಳ್ಳಿ',
    totalGoals: 'ಒಟ್ಟು ಗುರಿಗಳು',
    completedGoals: 'ಪೂರ್ಣಗೊಂಡವು',
    overallProgress: 'ಒಟ್ಟು ಪ್ರಗತಿ',
    dailyMotivation: 'ದೈನಂದಿನ ಪ್ರೇರಣೆ',
  },
};

const ta: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'உங்கள் ஆண்டு, உங்கள் இலக்கு, உங்கள் பயணம்',
  chooseLanguageTitle: 'My2027Vision-க்கு வரவேற்கிறோம்',
  chooseLanguageSubtitle: 'தொடங்க உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.',
  continueBtn: 'தொடரவும்',
  enterDashboard: 'என் 2027 டாஷ்போர்டை திற',
  nextWish: 'அடுத்த வாழ்த்து',
  wishLabel: 'புத்தாண்டு வாழ்த்து',
  playAudio: 'ஆடியோ கேள்',
  pauseAudio: 'நிறுத்து',
  resumeAudio: 'தொடரு',
  stopAudio: 'முழுவதும் நிறுத்து',
  replayAudio: 'மீண்டும் கேள்',
  nav: {
    home: 'முகப்பு',
    vision: 'விஷன் போர்டு',
    monthly: 'மாதாந்திர இலக்கு',
    longterm: 'நீண்ட கால',
    discover: 'புதியதைக் கண்டறி',
    challenges: 'சவால்கள்',
    bucket: 'பக்கெட் லிஸ்ட்',
    letter: 'எதிர்கால கடிதம்',
    settings: 'அமைப்புகள்',
    more: 'மேலும்',
  },
  months: [
    'ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்',
    'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'தெளிவான இலக்குடன் உங்கள் 2027ஐ வடிவமைக்கவும்',
    totalGoals: 'மொத்த இலக்குகள்',
    completedGoals: 'முடிந்தவை',
    overallProgress: 'மொத்த முன்னேற்றம்',
    dailyMotivation: 'தினசரி உந்துதல்',
  },
};

const ml: UIStrings = {
  ...en,
  appName: 'My2027Vision',
  tagline: 'നിങ്ങളുടെ വർഷം, നിങ്ങളുടെ ലക്ഷ്യം, നിങ്ങളുടെ യാത്ര',
  chooseLanguageTitle: 'My2027Vision-ലേക്ക് സ്വാഗതം',
  chooseLanguageSubtitle: 'തുടങ്ങാൻ നിങ്ങളുടെ ഇഷ്ട ഭാഷ തിരഞ്ഞെടുക്കുക.',
  continueBtn: 'തുടരുക',
  enterDashboard: 'എന്റെ 2027 ഡാഷ്‌ബോർഡ് തുറക്കുക',
  nextWish: 'അടുത്ത ആശംസ',
  wishLabel: 'പുതുവത്സര ആശംസ',
  playAudio: 'ഓഡിയോ കേൾക്കുക',
  pauseAudio: 'താൽക്കാലികമായി നിർത്തുക',
  resumeAudio: 'വീണ്ടും തുടരുക',
  stopAudio: 'നിർത്തുക',
  replayAudio: 'വീണ്ടും കേൾക്കുക',
  nav: {
    home: 'ഹോം',
    vision: 'വിഷൻ ബോർഡ്',
    monthly: 'മാസ ലക്ഷ്യങ്ങൾ',
    longterm: 'ദീർഘകാല',
    discover: 'പുതിയത് കണ്ടെത്തുക',
    challenges: 'വെല്ലുവിളികൾ',
    bucket: 'ബക്കറ്റ് ലിസ്റ്റ്',
    letter: 'ഭാവിക്കുള്ള കത്ത്',
    settings: 'ക്രമീകരണങ്ങൾ',
    more: 'കൂടുതൽ',
  },
  months: [
    'ജനുവരി', 'ഫെബ്രുവരി', 'മാർച്ച്', 'ഏപ്രിൽ', 'മെയ്', 'ജൂൺ',
    'ജൂലൈ', 'ഓഗസ്റ്റ്', 'സെപ്റ്റംബർ', 'ഒക്ടോബർ', 'നവംബർ', 'ഡിസംബർ',
  ],
  home: {
    ...en.home,
    welcomeHeading: 'വ്യക്തമായ ലക്ഷ്യത്തോടെ 2027 രൂപപ്പെടുത്താം',
    totalGoals: 'ആകെ ലക്ഷ്യങ്ങൾ',
    completedGoals: 'പൂർത്തിയായവ',
    overallProgress: 'ആകെ പുരോഗതി',
    dailyMotivation: 'ദൈനംദിന പ്രചോദനം',
  },
};

const bho: UIStrings = {
  ...hi,
  tagline: 'राउर साल, राउर सपना, राउर सफर',
  chooseLanguageTitle: 'My2027Vision में राउर स्वागत बा',
  chooseLanguageSubtitle: 'शुरू करे खातिर आपन पसंद के भाषा चुनीं। सेटिंग्स में कभी भी बदल सकेनीं।',
  continueBtn: 'आगे बढ़ीं',
  enterDashboard: 'हमार 2027 डैशबोर्ड खोलीं',
  nextWish: 'अगिला शुभकामना',
  wishLabel: 'नया साल के शुभकामना',
  playAudio: 'ऑडियो सुनीं',
  pauseAudio: 'रोकीं',
  resumeAudio: 'फेर चलाईं',
  stopAudio: 'बंद करीं',
  replayAudio: 'दोबारा सुनीं',
  home: {
    ...hi.home,
    welcomeHeading: 'साफ सोच आ मजबूत इरादा से 2027 सँवारीं',
    welcomeSub: 'राउर सभे लक्ष्य, सपना आ नोट्स खाली राउर डिवाइस पर सुरक्षित रहेला।',
    dailyMotivation: 'आज के प्रेरणा',
    nextQuote: 'अगिला विचार',
  },
};

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  en, hi, mr, gu, pa, te, kn, ta, ml, bho,
};

export const getStrings = (code: LanguageCode): UIStrings => {
  return UI_STRINGS[code] || UI_STRINGS.en;
};
