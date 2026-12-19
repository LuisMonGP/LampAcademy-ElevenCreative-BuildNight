import { useEffect, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { CreateRoadmapScreen } from './screens/CreateRoadmapScreen';
import { LearningPathScreen } from './screens/LearningPathScreen';
import { MicroLessonScreen } from './screens/MicroLessonScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RoadmapsLibraryScreen } from './screens/RoadmapsLibraryScreen';
import { AppProvider, useAppState } from './state/AppContext';
import type { AppTab, LessonNode, ThemeMode } from './types/domain';

function LampApp() {
  const { workspace, activeRoadmap, setActiveRoadmap, markExplorerVisited } = useAppState();
  const [activeTab, setActiveTab] = useState<AppTab>('path');
  const [activeLessonNode, setActiveLessonNode] = useState<LessonNode | null>(null);
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  if (!workspace.profile.onboardingCompleted) {
    return <OnboardingScreen onFinish={() => setActiveTab('explore')} />;
  }

  if (activeLessonNode) {
    return (
      <MicroLessonScreen
        roadmap={activeRoadmap}
        node={activeLessonNode}
        onExit={() => setActiveLessonNode(null)}
        onComplete={() => setActiveLessonNode(null)}
      />
    );
  }

  function handleSelectTab(tab: AppTab) {
    setActiveTab(tab);
    if (tab === 'explore') {
      markExplorerVisited();
    }
  }

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      roadmaps={workspace.roadmaps}
      activeRoadmap={activeRoadmap}
      onSelectRoadmap={(roadmapId) => {
        setActiveRoadmap(roadmapId);
        setActiveTab('path');
      }}
      streakDays={workspace.streakDays}
      xp={workspace.xp}
      minutesToday={workspace.minutesToday}
      dailyGoalMinutes={workspace.profile.dailyGoalMinutes}
      theme={theme}
      onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      showStatsHeader={activeTab === 'path'}
    >
      {activeTab === 'path' && (
        <LearningPathScreen
          onStartLesson={(node) => setActiveLessonNode(node)}
          onExploreSuggestions={() => handleSelectTab('explore')}
        />
      )}

      {activeTab === 'explore' && (
        <CreateRoadmapScreen onRoadmapCreated={() => setActiveTab('path')} />
      )}

      {activeTab === 'roadmaps' && (
        <RoadmapsLibraryScreen
          onOpenRoadmap={(roadmapId) => {
            setActiveRoadmap(roadmapId);
            setActiveTab('path');
          }}
          onCreateNew={() => handleSelectTab('explore')}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileScreen onRestartOnboarding={() => setActiveTab('path')} />
      )}
    </AppShell>
  );
}

export function App() {
  return (
    <AppProvider>
      <LampApp />
    </AppProvider>
  );
}

export default App;
