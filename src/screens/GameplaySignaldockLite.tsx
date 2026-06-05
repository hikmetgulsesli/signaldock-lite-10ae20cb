// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Gameplay - SignalDock Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Pause, RotateCcw, Settings } from "lucide-react";


export type GameplaySignaldockLiteActionId = "start-simulation-1" | "pause-game-2" | "settings-3" | "restart-level-4" | "settings-5" | "pause-6";

export interface GameplaySignaldockLiteProps {
  actions?: Partial<Record<GameplaySignaldockLiteActionId, () => void>>;
  runtime?: { player?: { lane?: number; position?: number }; obstacles?: Array<{ lane?: number; position?: number }>; shards?: Array<{ lane?: number; position?: number }>; score?: number; energy?: number; lives?: number; paused?: boolean; started?: boolean };

}

export function GameplaySignaldockLite({ actions, runtime }: GameplaySignaldockLiteProps) {
  const started = runtime?.started ?? false;
  const paused = runtime?.paused ?? false;
  const score = runtime?.score ?? 0;
  const energy = runtime?.energy ?? 100;
  const lives = runtime?.lives ?? 3;
  const playerLane = runtime?.player?.lane ?? 1;
  const obstacles = runtime?.obstacles ?? [];
  const shards = runtime?.shards ?? [];

  const formatScore = (n: number) => n.toLocaleString('en-US', { minimumIntegerDigits: 5, useGrouping: true });

  return (
    <>
      {/* Environmental Background Layer */}
      <div className="absolute inset-0 z-0 bg-grid-pattern pointer-events-none"></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-dim/0 via-background/80 to-background pointer-events-none"></div>
      {/* Start Game Modal Overlay (Level 3 - Modal/Popups) */}
      {!started && (
      <div className="absolute inset-0 z-[100] flex items-center justify-center backdrop-blur-xl bg-surface/70 transition-opacity duration-300" id="start-modal">
      <div className="flex flex-col items-center gap-8 p-8 max-w-md text-center">
      <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface drop-shadow-[0_0_15px_rgba(218,226,253,0.5)]">
                      SIGNAL<span className="text-primary">DOCK</span>
      </h1>
      <div className="flex flex-col gap-2">
      <button className="relative overflow-hidden group border border-primary bg-primary/10 hover:bg-primary text-primary hover:text-on-primary shadow-[0_0_15px_theme('colors.primary')] hover:shadow-[0_0_30px_theme('colors.primary')] transition-colors duration-300 rounded px-8 py-4 font-label-mono text-label-mono uppercase tracking-widest outline-none focus:ring-2 ring-primary ring-offset-2 ring-offset-background" type="button" data-action-id="start-simulation-1" onClick={actions?.["start-simulation-1"]}>
      <span className="relative z-10">Start Simulation</span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out"></div>
      </button>
      <p className="font-label-mono text-label-mono text-outline text-xs mt-2 opacity-60">ESC TO PAUSE</p>
      </div>
      </div>
      </div>
      )}
      {/* TopAppBar JSON Component */}
      <header className="fixed top-0 w-full backdrop-blur-xl bg-surface/30 flex justify-between items-center px-hud-padding py-unit z-50">
      <div className="font-display-lg text-display-lg font-bold text-primary tracking-tight">SignalDock Lite</div>
      {/* Desktop Actions (Hidden on Mobile) */}
      <div className="hidden md:flex items-center gap-2">
      <button aria-label="Pause Game" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 duration-100 p-2 flex items-center justify-center rounded hover:bg-surface-variant/30" type="button" data-action-id="pause-game-2" onClick={actions?.["pause-game-2"]}>
      <Pause  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Settings" className="text-on-surface-variant hover:text-primary-container transition-colors active:scale-95 duration-100 p-2 flex items-center justify-center rounded hover:bg-surface-variant/30" type="button" data-action-id="settings-3" onClick={actions?.["settings-3"]}>
      <Settings  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Level Progress Segmented Bar (Digital Readout Style) */}
      <div className="fixed top-[60px] left-1/2 -translate-x-1/2 w-[60vw] max-w-2xl h-1 flex gap-1 z-40 pointer-events-none opacity-80">
      <div className="flex-1 bg-tertiary shadow-[0_0_8px_theme('colors.tertiary')]"></div>
      <div className="flex-1 bg-tertiary shadow-[0_0_8px_theme('colors.tertiary')]"></div>
      <div className="flex-1 bg-tertiary shadow-[0_0_8px_theme('colors.tertiary')]"></div>
      <div className="flex-1 bg-tertiary shadow-[0_0_8px_theme('colors.tertiary')] animate-pulse"></div>
      <div className="flex-1 bg-surface-variant/40"></div>
      <div className="flex-1 bg-surface-variant/40"></div>
      <div className="flex-1 bg-surface-variant/40"></div>
      <div className="flex-1 bg-surface-variant/40"></div>
      <div className="flex-1 bg-surface-variant/40"></div>
      <div className="flex-1 bg-surface-variant/40"></div>
      </div>
      {/* HUD Overlay Stats (Level 2 - HUD Overlays) */}
      <div className="fixed top-[80px] left-0 right-0 px-hud-padding flex justify-between items-start pointer-events-none z-40">
      {/* Left Stats (Score/Combo) */}
      <div className="flex flex-col gap-3 pointer-events-auto">
      <div className="backdrop-blur-md bg-surface-container-high/40 border border-outline-variant/30 rounded px-4 py-2 flex items-center gap-4 shadow-lg shadow-black/20">
      <span className="font-label-mono text-label-mono text-outline">SCORE</span>
      <span className="font-label-mono text-label-mono text-primary text-lg drop-shadow-[0_0_5px_theme('colors.primary')]">{formatScore(score)}</span>
      </div>
      <div className="backdrop-blur-md bg-surface-container-high/40 border border-outline-variant/30 rounded px-4 py-1.5 flex items-center gap-4 shadow-lg shadow-black/20 w-max">
      <span className="font-label-mono text-label-mono text-outline">COMBO</span>
      <span className="font-label-mono text-label-mono text-secondary drop-shadow-[0_0_5px_theme('colors.secondary')]">x3</span>
      </div>
      </div>
      {/* Right Stats (Level & Custom Restart Action) */}
      <div className="flex flex-col gap-3 items-end pointer-events-auto">
      <div className="backdrop-blur-md bg-surface-container-high/40 border border-outline-variant/30 rounded px-4 py-2 flex items-center gap-4 shadow-lg shadow-black/20">
      <span className="font-label-mono text-label-mono text-outline">LEVEL</span>
      <span className="font-label-mono text-label-mono text-tertiary drop-shadow-[0_0_5px_theme('colors.tertiary')] text-lg">{String(lives).padStart(2, '0')}</span>
      </div>
      <button aria-label="Restart Level" className="backdrop-blur-md bg-surface-container-high/40 border border-outline-variant/30 rounded p-2 hover:border-primary/50 text-on-surface-variant hover:text-primary transition-colors active:scale-95 shadow-lg shadow-black/20 group" type="button" data-action-id="restart-level-4" onClick={actions?.["restart-level-4"]}>
      <RotateCcw  style={{fontVariationSettings: "'FILL' 0"}} className="group-hover:rotate-180 transition-transform duration-500" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Playfield Canvas (Level 1 - Playfield Elements) */}
      <main className="flex-1 w-full h-full relative z-10 flex justify-center items-end pb-[100px] md:pb-[80px] px-gutter pt-32">
      {/* Lanes Container */}
      <div className="flex gap-2 md:gap-4 w-full max-w-3xl h-[85%] relative border-t border-surface-variant/20">
      {/* Lane 1: Primary (Cyan) */}
      <div className="flex-1 relative border-l border-r border-surface-variant/10 bg-[linear-gradient(180deg,transparent,rgba(142,213,255,0.02))] overflow-hidden flex justify-center">
      {playerLane === 0 && (
      <div className="absolute bottom-[10%] w-10 h-10 rounded border border-primary bg-primary shadow-[0_0_20px_theme('colors.primary')]"></div>
      )}
      {obstacles.filter(o => o.lane === 0 && typeof o.position === 'number').map((o, i) => (
        <div key={`obs-0-${i}`} className="absolute w-10 h-10 rounded border border-error bg-error shadow-[0_0_20px_theme('colors.error')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((o.position as number) / 10)))}%` }}></div>
      ))}
      {shards.filter(s => s.lane === 0 && typeof s.position === 'number').map((s, i) => (
        <div key={`shd-0-${i}`} className="absolute w-8 h-8 rounded-full border border-tertiary bg-tertiary shadow-[0_0_20px_theme('colors.tertiary')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((s.position as number) / 10)))}%` }}></div>
      ))}
      {/* Dock Receptor */}
      <div className="absolute bottom-0 w-[80%] h-16 border-t-4 border-primary bg-[linear-gradient(0deg,rgba(142,213,255,0.1),transparent)] shadow-[0_-15px_30px_rgba(142,213,255,0.15)] rounded-t-sm"></div>
      </div>
      {/* Lane 2: Tertiary (Green) */}
      <div className="flex-1 relative border-l border-r border-surface-variant/10 bg-[linear-gradient(180deg,transparent,rgba(84,231,136,0.02))] overflow-hidden flex justify-center">
      {playerLane === 1 && (
      <div className="absolute bottom-[10%] w-10 h-10 rounded-full border border-tertiary bg-tertiary shadow-[0_0_20px_theme('colors.tertiary')]"></div>
      )}
      {obstacles.filter(o => o.lane === 1 && typeof o.position === 'number').map((o, i) => (
        <div key={`obs-1-${i}`} className="absolute w-10 h-10 rounded border border-error bg-error shadow-[0_0_20px_theme('colors.error')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((o.position as number) / 10)))}%` }}></div>
      ))}
      {shards.filter(s => s.lane === 1 && typeof s.position === 'number').map((s, i) => (
        <div key={`shd-1-${i}`} className="absolute w-8 h-8 rounded-full border border-tertiary bg-tertiary shadow-[0_0_20px_theme('colors.tertiary')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((s.position as number) / 10)))}%` }}></div>
      ))}
      {/* Dock Receptor */}
      <div className="absolute bottom-0 w-[80%] h-16 border-t-4 border-tertiary bg-[linear-gradient(0deg,rgba(84,231,136,0.1),transparent)] shadow-[0_-15px_30px_rgba(84,231,136,0.15)] rounded-t-sm"></div>
      </div>
      {/* Lane 3: Secondary (Pink) */}
      <div className="flex-1 relative border-l border-r border-surface-variant/10 bg-[linear-gradient(180deg,transparent,rgba(255,175,211,0.02))] overflow-hidden flex justify-center">
      {playerLane === 2 && (
      <div className="absolute bottom-[10%] w-10 h-10 rounded border border-secondary bg-secondary shadow-[0_0_20px_theme('colors.secondary')]"></div>
      )}
      {obstacles.filter(o => o.lane === 2 && typeof o.position === 'number').map((o, i) => (
        <div key={`obs-2-${i}`} className="absolute w-10 h-10 rounded border border-error bg-error shadow-[0_0_20px_theme('colors.error')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((o.position as number) / 10)))}%` }}></div>
      ))}
      {shards.filter(s => s.lane === 2 && typeof s.position === 'number').map((s, i) => (
        <div key={`shd-2-${i}`} className="absolute w-8 h-8 rounded-full border border-tertiary bg-tertiary shadow-[0_0_20px_theme('colors.tertiary')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((s.position as number) / 10)))}%` }}></div>
      ))}
      {/* Dock Receptor */}
      <div className="absolute bottom-0 w-[80%] h-16 border-t-4 border-secondary bg-[linear-gradient(0deg,rgba(255,175,211,0.1),transparent)] shadow-[0_-15px_30px_rgba(255,175,211,0.15)] rounded-t-sm"></div>
      </div>
      {/* Lane 4: Error (Orange/Red) */}
      <div className="flex-1 relative border-l border-r border-surface-variant/10 bg-[linear-gradient(180deg,transparent,rgba(255,180,171,0.02))] overflow-hidden flex justify-center">
      {playerLane === 3 && (
      <div className="absolute bottom-[10%] w-10 h-10 rounded-full border border-error bg-error shadow-[0_0_20px_theme('colors.error')] animate-pulse"></div>
      )}
      {obstacles.filter(o => o.lane === 3 && typeof o.position === 'number').map((o, i) => (
        <div key={`obs-3-${i}`} className="absolute w-10 h-10 rounded border border-error bg-error shadow-[0_0_20px_theme('colors.error')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((o.position as number) / 10)))}%` }}></div>
      ))}
      {shards.filter(s => s.lane === 3 && typeof s.position === 'number').map((s, i) => (
        <div key={`shd-3-${i}`} className="absolute w-8 h-8 rounded-full border border-tertiary bg-tertiary shadow-[0_0_20px_theme('colors.tertiary')]" style={{ top: `${Math.max(0, Math.min(95, 100 - ((s.position as number) / 10)))}%` }}></div>
      ))}
      {/* Dock Receptor */}
      <div className="absolute bottom-0 w-[80%] h-16 border-t-4 border-error bg-[linear-gradient(0deg,rgba(255,180,171,0.1),transparent)] shadow-[0_-15px_30px_rgba(255,180,171,0.15)] rounded-t-sm"></div>
      </div>
      </div>
      </main>
      {/* BottomNavBar JSON Component (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-gutter pb-safe-area backdrop-blur-md bg-surface-container-low/40 pt-2 border-t border-surface-variant/20">
      <button className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-variant/50 active:scale-90 transition-transform rounded-lg w-20" type="button" data-action-id="settings-5" onClick={actions?.["settings-5"]}>
      <Settings  style={{fontVariationSettings: "'FILL' 0"}} className="mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-mono text-label-mono text-[10px]">Settings</span>
      </button>
      <button className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-variant/50 active:scale-90 transition-transform rounded-lg w-20" type="button" data-action-id="pause-6" onClick={actions?.["pause-6"]}>
      <Pause  style={{fontVariationSettings: "'FILL' 0"}} className="mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-mono text-label-mono text-[10px]">Pause</span>
      </button>
      </nav>
    </>
  );
}
