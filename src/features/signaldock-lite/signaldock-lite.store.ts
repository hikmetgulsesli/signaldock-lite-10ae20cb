import { useSyncExternalStore } from 'react';
import { createGameRuntime, GameRuntime, GameRuntimeState } from '../../game/game-runtime';

export type Screen = 'gameplay' | 'settings';

export interface AppState {
  screen: Screen;
  runtime: GameRuntime;
}

let runtimeSingleton: GameRuntime | null = null;

export function getOrCreateRuntime(): GameRuntime {
  if (!runtimeSingleton) {
    runtimeSingleton = createGameRuntime();
  }
  return runtimeSingleton;
}

let appState: AppState = {
  screen: 'gameplay',
  runtime: getOrCreateRuntime(),
};

const appListeners = new Set<() => void>();

function notifyApp() {
  for (const fn of appListeners) fn();
}

export function setScreen(screen: Screen) {
  appState = { ...appState, screen };
  notifyApp();
}

export function getAppState(): AppState {
  return appState;
}

export function subscribeApp(callback: () => void) {
  appListeners.add(callback);
  return () => {
    appListeners.delete(callback);
  };
}

export function useAppScreen(): Screen {
  return useSyncExternalStore(
    subscribeApp,
    () => appState.screen,
    () => appState.screen
  );
}

export function useRuntimeState(): GameRuntimeState {
  const runtime = appState.runtime;
  return useSyncExternalStore(
    (cb) => {
      const wrapped = () => cb();
      // runtime state changes are driven by requestAnimationFrame loop; we attach a listener
      // but useSyncExternalStore needs a snapshot getter. We use a lightweight subscription
      // by wrapping the runtime's internal dispatch via a proxy listener pattern.
      // To keep it simple and correct, we subscribe to a synthetic store that mirrors runtime.
      return subscribeRuntime(cb);
    },
    () => runtime.state,
    () => runtime.state
  );
}

let runtimeListeners = new Set<() => void>();
let runtimeSubscribed = false;

function subscribeRuntime(callback: () => void) {
  runtimeListeners.add(callback);
  if (!runtimeSubscribed) {
    runtimeSubscribed = true;
    const originalDispatch = appState.runtime.dispatch;
    appState.runtime.dispatch = (action) => {
      originalDispatch(action);
      for (const fn of runtimeListeners) fn();
    };
  }
  return () => {
    runtimeListeners.delete(callback);
  };
}
