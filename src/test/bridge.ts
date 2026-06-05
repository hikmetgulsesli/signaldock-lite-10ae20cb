import { createGameRuntime, GameRuntimeState, GameAction } from '../game/game-runtime';
import { createRepo, Preferences } from '../features/signaldock-lite/signaldock-lite.repo';

export interface TestBridge {
  runtime: ReturnType<typeof createGameRuntime>;
  repo: ReturnType<typeof createRepo>;
  dispatch: (action: GameAction) => void;
  getState: () => GameRuntimeState;
  setPrefs: (prefs: Preferences) => void;
  getPrefs: () => Preferences;
}

export function createTestBridge(): TestBridge {
  const runtime = createGameRuntime();
  const repo = createRepo();
  return {
    runtime,
    repo,
    dispatch: (action) => runtime.dispatch(action),
    getState: () => runtime.state,
    setPrefs: (prefs) => {
      repo.savePreferences(prefs);
      repo.applyPreferences(prefs);
    },
    getPrefs: () => repo.loadPreferences(),
  };
}
