export type AppTab = 'path' | 'explore' | 'roadmaps' | 'profile';

export type OnboardingStep = 'voice' | 'age' | 'interests' | 'daily-goal';

export type ThemeMode = 'dark' | 'light';

export type VoiceProvider = 'ElevenLabs' | 'OpenAI' | 'Edge';

export type VoiceTone = 'Cálido' | 'Enérgico' | 'Sereno';

export type VoiceSpeed = 0.9 | 1.0 | 1.2;

export interface VoicePreference {
  provider: VoiceProvider;
  tone: VoiceTone;
  speed: VoiceSpeed;
}

export interface UserProfile {
  userId: string;
  name: string;
  age: number;
  level: string;
  interests: string[];
  dailyGoalMinutes: number;
  voice: VoicePreference;
  onboardingCompleted: boolean;
  createdAt: string;
}

export type RoadmapGoalType = 'short' | 'long';

export interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  prompt: string;
  formula?: string;
  lumiHint: string;
  options: QuizOption[];
  explanation: string;
  xpReward: number;
  estimatedMinutes: number;
}

export type NodeKind = 'lesson' | 'reward';

export interface LessonNode {
  id: string;
  title: string;
  kind: NodeKind;
  completed: boolean;
  xpReward: number;
  estimatedMinutes: number;
  quiz: QuizQuestion;
}

export interface Roadmap {
  id: string;
  title: string;
  moduleLabel: string;
  icon: string;
  goalType: RoadmapGoalType;
  topic: string;
  createdAt: string;
  completedAt?: string;
  nodes: LessonNode[];
}

export interface ResearchTopic {
  id: string;
  query: string;
  icon: string;
  timestamp: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface UserWorkspace {
  profile: UserProfile;
  xp: number;
  streakDays: number;
  minutesToday: number;
  activeRoadmapId: string;
  roadmaps: Roadmap[];
  researchHistory: ResearchTopic[];
  badges: Badge[];
}

export interface PersistedStore {
  version: 1;
  activeUserId: string;
  users: Record<string, UserWorkspace>;
}
