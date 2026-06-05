import { useEffect } from 'react';
import { GameplaySignaldockLite } from './screens';
import { GameSettingsSignaldockLite } from './screens';
import { useAppScreen, getOrCreateRuntime, setScreen } from './features/signaldock-lite/signaldock-lite.store';
import { createRepo, loadPreferences, applyPreferences } from './features/signaldock-lite/signaldock-lite.repo';
import { actStartGame } from './features/surf-gameplay/act_start_game';
import { actPauseGame } from './features/surf-gameplay/act_pause_game';
import { actRestartGame } from './features/surf-gameplay/act_restart_game';

function AppContent() {
  const screen = useAppScreen();
  const runtime = getOrCreateRuntime();

  useEffect(() => {
    const prefs = loadPreferences();
    applyPreferences(prefs);
  }, []);

  const gameplayActions = {
    'start-simulation-1': () => actStartGame(),
    'pause-game-2': () => actPauseGame(),
    'settings-3': () => setScreen('settings'),
    'restart-level-4': () => actRestartGame(),
    'settings-5': () => setScreen('settings'),
    'pause-6': () => actPauseGame(),
  };

  const settingsActions = {
    'esc-1': () => setScreen('gameplay'),
    'return-to-gameplay-2': () => setScreen('gameplay'),
    'save-preferences-3': () => {
      const repo = createRepo();
      const prefs = repo.loadPreferences();
      repo.savePreferences(prefs);
      setScreen('gameplay');
    },
    'reset-to-defaults-4': () => {
      const repo = createRepo();
      repo.resetPreferences();
      setScreen('gameplay');
    },
  };

  return (
    <>
      {screen === 'gameplay' && (
        <GameplaySignaldockLite actions={gameplayActions} runtime={runtime.state} />
      )}
      {screen === 'settings' && (
        <GameSettingsSignaldockLite actions={settingsActions} />
      )}
    </>
  );
}

export default function App() {
  useEffect(() => {
    const runtime = getOrCreateRuntime();
    const repo = createRepo();
    (window as any).app = {
      get state() {
        return {
          screen: repo.getState().screen,
          runtime: runtime.state,
        };
      },
      actions: {
        start: () => runtime.start(),
        pause: () => runtime.pause(),
        resume: () => runtime.resume(),
        restart: () => runtime.restart(),
        moveLeft: () => runtime.moveLeft(),
        moveRight: () => runtime.moveRight(),
        setScreen: (s: 'gameplay' | 'settings') => setScreen(s),
        setSpeed: (speed: number) => runtime.setSpeed(speed),
      },
    };
  }, []);

  return (
    <div
      data-setfarm-root="signaldock-lite"
      data-testid="setfarm-app-root"
      className="relative h-screen w-screen overflow-hidden bg-slate-950 text-slate-50"
    >
      <AppContent />
    </div>
  );
}
