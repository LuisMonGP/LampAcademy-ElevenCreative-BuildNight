import { DEFAULT_USER_ID, createDefaultWorkspace } from '../data/seedRoadmaps';
import type { PersistedStore, UserWorkspace } from '../types/domain';

export const STORAGE_KEY = 'lumi.state.v1';

export function createInitialStore(userId: string = DEFAULT_USER_ID): PersistedStore {
  return {
    version: 1,
    activeUserId: userId,
    users: {
      [userId]: createDefaultWorkspace(userId),
    },
  };
}

function isValidStore(raw: unknown): raw is PersistedStore {
  if (!raw || typeof raw !== 'object') return false;
  const candidate = raw as Partial<PersistedStore>;
  return (
    candidate.version === 1 &&
    typeof candidate.activeUserId === 'string' &&
    Boolean(candidate.users) &&
    typeof candidate.users === 'object' &&
    Boolean(candidate.users?.[candidate.activeUserId])
  );
}

/**
 * Loads the persisted multi-profile-ready store from localStorage.
 * Falls back safely to a fresh initial store if storage is unavailable or corrupt.
 */
export function loadStore(): PersistedStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStore();
    const parsed: unknown = JSON.parse(raw);
    if (!isValidStore(parsed)) return createInitialStore();
    return parsed;
  } catch {
    return createInitialStore();
  }
}

export function saveStore(store: PersistedStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private-mode failures gracefully.
  }
}

export function getActiveWorkspace(store: PersistedStore): UserWorkspace {
  return store.users[store.activeUserId] ?? createDefaultWorkspace(store.activeUserId);
}

export function updateActiveWorkspace(
  store: PersistedStore,
  updater: (workspace: UserWorkspace) => UserWorkspace,
): PersistedStore {
  const current = getActiveWorkspace(store);
  return {
    ...store,
    users: {
      ...store.users,
      [store.activeUserId]: updater(current),
    },
  };
}

export function upsertUserWorkspace(store: PersistedStore, workspace: UserWorkspace): PersistedStore {
  return {
    ...store,
    activeUserId: workspace.profile.userId,
    users: {
      ...store.users,
      [workspace.profile.userId]: workspace,
    },
  };
}
