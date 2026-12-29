import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { BucketListView } from './components/BucketListView';
import { ChallengesView } from './components/ChallengesView';
import { DiscoverView } from './components/DiscoverView';
import { FutureSelfLetterView } from './components/FutureSelfLetterView';
import { GreetingScreen } from './components/GreetingScreen';
import { HomeDashboard } from './components/HomeDashboard';
import { LanguageSelector } from './components/LanguageSelector';
import { LongTermPlannerView } from './components/LongTermPlannerView';
import { MonthlyPlannerView } from './components/MonthlyPlannerView';
import { SettingsView } from './components/SettingsView';
import { VisionBoardView } from './components/VisionBoardView';
import { createDefaultState } from './data/content';
import { getLanguageMeta } from './data/languages';
import { getStrings } from './data/uiStrings';
import {
  AppState,
  BucketListItem,
  ChallengeProgress,
  FutureSelfLetter,
  HobbyId,
  InterestField,
  LanguageCode,
  LongTermGoal,
  MonthlyGoal,
  NavSection,
  ThemeMode,
  VisionItem,
} from './types';
import { clearAppState, loadAppState, saveAppState } from './utils/storage';

type AppStage = 'language' | 'greeting' | 'app';

function getInitialStage(state: AppState): AppStage {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'app';
    }
  }
  if (!state.preferences.languageSelected) return 'language';
  if (!state.preferences.greetingSeen) return 'greeting';
  return 'app';
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [stage, setStage] = useState<AppStage>(() => getInitialStage(loadAppState()));
  const [activeSection, setActiveSection] = useState<NavSection>('home');

  const strings = getStrings(state.preferences.language);
  const langMeta = getLanguageMeta(state.preferences.language);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.preferences.theme]);

  const setLanguage = (language: LanguageCode) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, language },
    }));
  };

  const setTheme = (theme: ThemeMode) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, theme },
    }));
  };

  const toggleTheme = () => {
    setTheme(state.preferences.theme === 'dark' ? 'light' : 'dark');
  };

  const handleConfirmLanguage = () => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, languageSelected: true },
    }));
    setStage('greeting');
  };

  const handleEnterDashboard = () => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        languageSelected: true,
        greetingSeen: true,
      },
    }));
    setStage('app');
  };

  const handleToggleFavoriteQuote = (quoteId: string) => {
    setState((prev) => {
      const exists = prev.favoriteQuoteIds.includes(quoteId);
      return {
        ...prev,
        favoriteQuoteIds: exists
          ? prev.favoriteQuoteIds.filter((id) => id !== quoteId)
          : [...prev.favoriteQuoteIds, quoteId],
      };
    });
  };

  const handleAddVisionItem = (item: VisionItem) => {
    setState((prev) => ({ ...prev, visionItems: [item, ...prev.visionItems] }));
  };

  const handleDeleteVisionItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      visionItems: prev.visionItems.filter((item) => item.id !== id),
    }));
  };

  const handleAddMonthlyGoal = (goal: MonthlyGoal) => {
    setState((prev) => ({ ...prev, monthlyGoals: [goal, ...prev.monthlyGoals] }));
  };

  const handleUpdateMonthlyGoal = (goal: MonthlyGoal) => {
    setState((prev) => ({
      ...prev,
      monthlyGoals: prev.monthlyGoals.map((g) => (g.id === goal.id ? goal : g)),
    }));
  };

  const handleDeleteMonthlyGoal = (id: string) => {
    setState((prev) => ({
      ...prev,
      monthlyGoals: prev.monthlyGoals.filter((g) => g.id !== id),
    }));
  };

  const handleAddLongTermGoal = (goal: LongTermGoal) => {
    setState((prev) => ({ ...prev, longTermGoals: [goal, ...prev.longTermGoals] }));
  };

  const handleUpdateLongTermGoal = (goal: LongTermGoal) => {
    setState((prev) => ({
      ...prev,
      longTermGoals: prev.longTermGoals.map((g) => (g.id === goal.id ? goal : g)),
    }));
  };

  const handleDeleteLongTermGoal = (id: string) => {
    setState((prev) => ({
      ...prev,
      longTermGoals: prev.longTermGoals.filter((g) => g.id !== id),
    }));
  };

  const handleSelectField = (selectedField: InterestField) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, selectedField },
    }));
  };

  const handleToggleHobby = (hobby: HobbyId) => {
    setState((prev) => {
      const exists = prev.preferences.selectedHobbies.includes(hobby);
      const selectedHobbies = exists
        ? prev.preferences.selectedHobbies.filter((h) => h !== hobby)
        : [...prev.preferences.selectedHobbies, hobby];
      return {
        ...prev,
        preferences: { ...prev.preferences, selectedHobbies },
      };
    });
  };

  const handleUpdateChallenge = (updated: ChallengeProgress) => {
    setState((prev) => {
      const exists = prev.challenges.some((c) => c.id === updated.id);
      return {
        ...prev,
        challenges: exists
          ? prev.challenges.map((c) => (c.id === updated.id ? updated : c))
          : [...prev.challenges, updated],
      };
    });
  };

  const handleAddBucketItem = (item: BucketListItem) => {
    setState((prev) => ({ ...prev, bucketList: [item, ...prev.bucketList] }));
  };

  const handleToggleBucketItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      bucketList: prev.bucketList.map((i) =>
        i.id === id ? { ...i, completed: !i.completed } : i
      ),
    }));
  };

  const handleDeleteBucketItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      bucketList: prev.bucketList.filter((i) => i.id !== id),
    }));
  };

  const handleChangeLetter = (letter: FutureSelfLetter) => {
    setState((prev) => ({ ...prev, letter }));
  };

  const handleImportState = (imported: AppState) => {
    setState({
      ...imported,
      preferences: {
        ...imported.preferences,
        languageSelected: true,
        greetingSeen: true,
      },
    });
    setStage('app');
  };

  const handleDeleteAllData = () => {
    clearAppState();
    const fresh = createDefaultState();
    setState(fresh);
    setActiveSection('home');
    setStage('language');
  };

  if (stage === 'language') {
    return (
      <LanguageSelector
        selectedLanguage={state.preferences.language}
        onSelect={setLanguage}
        onContinue={handleConfirmLanguage}
      />
    );
  }

  if (stage === 'greeting') {
    return (
      <GreetingScreen
        language={state.preferences.language}
        onEnterDashboard={handleEnterDashboard}
        onChangeLanguage={() => setStage('language')}
      />
    );
  }

  return (
    <AppShell
      activeSection={activeSection}
      onNavigate={setActiveSection}
      theme={state.preferences.theme}
      onToggleTheme={toggleTheme}
      strings={strings}
      languageName={langMeta.nativeName}
      onOpenGreeting={() => setStage('greeting')}
    >
      {activeSection === 'home' && (
        <HomeDashboard
          state={state}
          strings={strings}
          onNavigate={setActiveSection}
          onToggleFavoriteQuote={handleToggleFavoriteQuote}
          onOpenGreeting={() => setStage('greeting')}
        />
      )}

      {activeSection === 'vision' && (
        <VisionBoardView
          boardTitle={state.preferences.boardTitle}
          items={state.visionItems}
          strings={strings}
          onChangeBoardTitle={(boardTitle) =>
            setState((prev) => ({
              ...prev,
              preferences: { ...prev.preferences, boardTitle },
            }))
          }
          onAddItem={handleAddVisionItem}
          onDeleteItem={handleDeleteVisionItem}
        />
      )}

      {activeSection === 'monthly' && (
        <MonthlyPlannerView
          state={state}
          strings={strings}
          onAddGoal={handleAddMonthlyGoal}
          onUpdateGoal={handleUpdateMonthlyGoal}
          onDeleteGoal={handleDeleteMonthlyGoal}
        />
      )}

      {activeSection === 'longterm' && (
        <LongTermPlannerView
          goals={state.longTermGoals}
          strings={strings}
          onAddGoal={handleAddLongTermGoal}
          onUpdateGoal={handleUpdateLongTermGoal}
          onDeleteGoal={handleDeleteLongTermGoal}
        />
      )}

      {activeSection === 'discover' && (
        <DiscoverView
          selectedField={state.preferences.selectedField}
          selectedHobbies={state.preferences.selectedHobbies}
          strings={strings}
          onSelectField={handleSelectField}
          onToggleHobby={handleToggleHobby}
        />
      )}

      {activeSection === 'challenges' && (
        <ChallengesView
          challenges={state.challenges}
          strings={strings}
          onUpdateChallenge={handleUpdateChallenge}
        />
      )}

      {activeSection === 'bucket' && (
        <BucketListView
          items={state.bucketList}
          strings={strings}
          onAddItem={handleAddBucketItem}
          onToggleItem={handleToggleBucketItem}
          onDeleteItem={handleDeleteBucketItem}
        />
      )}

      {activeSection === 'letter' && (
        <FutureSelfLetterView
          letter={state.letter}
          strings={strings}
          onChangeLetter={handleChangeLetter}
        />
      )}

      {activeSection === 'settings' && (
        <SettingsView
          state={state}
          strings={strings}
          onChangeLanguage={setLanguage}
          onChangeTheme={setTheme}
          onImportState={handleImportState}
          onDeleteAllData={handleDeleteAllData}
          onReplayGreeting={() => setStage('greeting')}
        />
      )}
    </AppShell>
  );
}
