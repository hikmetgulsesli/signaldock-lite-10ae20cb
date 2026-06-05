import { getOrCreateRuntime, setScreen, AppState, getAppState } from './signaldock-lite.store';

export interface Preferences {
  speed: number;
  soundEnabled: boolean;
  particlesEnabled: boolean;
}

const STORAGE_KEY = 'signaldock-lite-prefs';

const defaults: Preferences = {
  speed: 2,
  soundEnabled: true,
  particlesEnabled: true,
};

export function loadPreferences(): Preferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return { ...defaults };
}

export function savePreferences(prefs: Preferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

export function resetPreferences(): Preferences {
  savePreferences(defaults);
  return { ...defaults };
}

export function applyPreferences(prefs: Preferences) {
  const runtime = getOrCreateRuntime();
  runtime.setSpeed(prefs.speed);
}

export interface RepoAPI {
  getState: () => AppState;
  setScreen: (screen: 'gameplay' | 'settings') => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  restartGame: () => void;
  moveLeft: () => void;
  moveRight: () => void;
  loadPreferences: () => Preferences;
  savePreferences: (prefs: Preferences) => void;
  resetPreferences: () => Preferences;
  applyPreferences: (prefs: Preferences) => void;
}

export function createRepo(): RepoAPI {
  return {
    getState: getAppState,
    setScreen,
    startGame: () => getOrCreateRuntime().start(),
    pauseGame: () => getOrCreateRuntime().pause(),
    resumeGame: () => getOrCreateRuntime().resume(),
    restartGame: () => getOrCreateRuntime().restart(),
    moveLeft: () => getOrCreateRuntime().moveLeft(),
    moveRight: () => getOrCreateRuntime().moveRight(),
    loadPreferences,
    savePreferences,
    resetPreferences,
    applyPreferences,
  };
}
