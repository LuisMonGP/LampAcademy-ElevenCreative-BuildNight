import type { ReactNode } from 'react';
import type { AppTab, Roadmap, ThemeMode } from '../../types/domain';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';
import { StatsHeader } from './StatsHeader';

interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  roadmaps: Roadmap[];
  activeRoadmap: Roadmap;
  onSelectRoadmap: (roadmapId: string) => void;
  streakDays: number;
  xp: number;
  minutesToday: number;
  dailyGoalMinutes: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  showStatsHeader?: boolean;
  children: ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  roadmaps,
  activeRoadmap,
  onSelectRoadmap,
  streakDays,
  xp,
  minutesToday,
  dailyGoalMinutes,
  theme,
  onToggleTheme,
  showStatsHeader = true,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        streakDays={streakDays}
        dailyGoalMinutes={dailyGoalMinutes}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-0">
        {showStatsHeader && (
          <StatsHeader
            roadmaps={roadmaps}
            activeRoadmap={activeRoadmap}
            onSelectRoadmap={onSelectRoadmap}
            streakDays={streakDays}
            xp={xp}
            minutesToday={minutesToday}
            dailyGoalMinutes={dailyGoalMinutes}
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        )}
        <div className="flex-1 flex flex-col">{children}</div>
      </div>

      <BottomNav activeTab={activeTab} onSelectTab={onSelectTab} />
    </div>
  );
}
