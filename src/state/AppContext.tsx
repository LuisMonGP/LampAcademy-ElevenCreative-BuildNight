import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  getActiveWorkspace,
  loadStore,
  saveStore,
  updateActiveWorkspace,
} from './storage';
import type {
  PersistedStore,
  Roadmap,
  UserProfile,
  UserWorkspace,
  VoicePreference,
} from '../types/domain';

interface AppContextValue {
  workspace: UserWorkspace;
  activeRoadmap: Roadmap;
  completedRoadmaps: Roadmap[];
  inProgressRoadmaps: Roadmap[];
  updateProfile: (patch: Partial<UserProfile>) => void;
  updateVoicePreference: (voice: VoicePreference) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  setActiveRoadmap: (roadmapId: string) => void;
  addRoadmap: (roadmap: Roadmap) => void;
  recordResearchTopic: (query: string, icon?: string) => void;
  completeLessonNode: (roadmapId: string, nodeId: string) => void;
  markExplorerVisited: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<PersistedStore>(() => loadStore());

  useEffect(() => {
    saveStore(store);
  }, [store]);

  const workspace = useMemo(() => getActiveWorkspace(store), [store]);

  const activeRoadmap = useMemo(() => {
    return (
      workspace.roadmaps.find((r) => r.id === workspace.activeRoadmapId) ??
      workspace.roadmaps[0]
    );
  }, [workspace.roadmaps, workspace.activeRoadmapId]);

  const completedRoadmaps = useMemo(
    () => workspace.roadmaps.filter((r) => r.nodes.length > 0 && r.nodes.every((n) => n.completed)),
    [workspace.roadmaps],
  );

  const inProgressRoadmaps = useMemo(
    () => workspace.roadmaps.filter((r) => !r.nodes.every((n) => n.completed)),
    [workspace.roadmaps],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      workspace,
      activeRoadmap,
      completedRoadmaps,
      inProgressRoadmaps,
      updateProfile(patch) {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            profile: { ...ws.profile, ...patch },
          })),
        );
      },
      updateVoicePreference(voice) {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            profile: { ...ws.profile, voice },
          })),
        );
      },
      completeOnboarding() {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            profile: { ...ws.profile, onboardingCompleted: true },
          })),
        );
      },
      resetOnboarding() {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            profile: { ...ws.profile, onboardingCompleted: false },
          })),
        );
      },
      setActiveRoadmap(roadmapId) {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            activeRoadmapId: roadmapId,
          })),
        );
      },
      addRoadmap(roadmap) {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            activeRoadmapId: roadmap.id,
            roadmaps: [roadmap, ...ws.roadmaps],
          })),
        );
      },
      recordResearchTopic(query, icon = 'auto_awesome') {
        const trimmed = query.trim();
        if (!trimmed) return;
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => {
            const withoutDup = ws.researchHistory.filter(
              (item) => item.query.toLowerCase() !== trimmed.toLowerCase(),
            );
            return {
              ...ws,
              researchHistory: [
                {
                  id: `res-${Date.now()}`,
                  query: trimmed,
                  icon,
                  timestamp: new Date().toISOString(),
                },
                ...withoutDup,
              ].slice(0, 8),
            };
          }),
        );
      },
      completeLessonNode(roadmapId, nodeId) {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => {
            let earnedXp = 0;
            let earnedMinutes = 0;

            const roadmaps = ws.roadmaps.map((roadmap) => {
              if (roadmap.id !== roadmapId) return roadmap;
              const nodes = roadmap.nodes.map((node) => {
                if (node.id !== nodeId || node.completed) return node;
                earnedXp += node.xpReward;
                earnedMinutes += node.estimatedMinutes;
                return { ...node, completed: true };
              });
              const allDone = nodes.length > 0 && nodes.every((n) => n.completed);
              return {
                ...roadmap,
                nodes,
                completedAt: allDone ? roadmap.completedAt ?? new Date().toISOString() : undefined,
              };
            });

            const completedCount = roadmaps.filter(
              (r) => r.nodes.length > 0 && r.nodes.every((n) => n.completed),
            ).length;
            const nextXp = ws.xp + earnedXp;

            const badges = ws.badges.map((badge) => {
              if (badge.id === 'xp-1000' && nextXp >= 1000) return { ...badge, unlocked: true };
              if (badge.id === 'primera-ruta' && completedCount >= 1) return { ...badge, unlocked: true };
              if (badge.id === 'modo-examen' && completedCount >= 2) return { ...badge, unlocked: true };
              return badge;
            });

            return {
              ...ws,
              roadmaps,
              xp: nextXp,
              minutesToday: ws.minutesToday + earnedMinutes,
              badges,
            };
          }),
        );
      },
      markExplorerVisited() {
        setStore((prev) =>
          updateActiveWorkspace(prev, (ws) => ({
            ...ws,
            badges: ws.badges.map((badge) =>
              badge.id === 'curioso-ia' ? { ...badge, unlocked: true } : badge,
            ),
          })),
        );
      },
    }),
    [workspace, activeRoadmap, completedRoadmaps, inProgressRoadmaps],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppProvider');
  }
  return ctx;
}
