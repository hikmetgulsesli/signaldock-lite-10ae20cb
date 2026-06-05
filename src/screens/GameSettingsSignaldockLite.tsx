// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Settings - SignalDock Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Music, RotateCcw, Volume2, X } from "lucide-react";


export type GameSettingsSignaldockLiteActionId = "esc-1" | "return-to-gameplay-2" | "save-preferences-3" | "reset-to-defaults-4";

export interface GameSettingsSignaldockLiteProps {
  actions?: Partial<Record<GameSettingsSignaldockLiteActionId, () => void>>;

}

export function GameSettingsSignaldockLite({ actions }: GameSettingsSignaldockLiteProps) {
  return (
    <>
      {/* Blurred Background simulating paused gameplay */}
      <div className="absolute inset-0 bg-cover bg-center z-0 filter blur-sm opacity-30" data-alt="A dynamic, high-speed retro-futuristic synthwave landscape in deep neon blue and navy tones. A glowing grid floor stretches towards a distant horizon under a dark star-field sky. Low-poly mountains loom in the background, illuminated by subtle, luminous cyber-cyan accents. The scene conveys a sense of speed, precision, and an immersive digital void aesthetic typical of arcade-style environments." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBCDsqXmSC9t33NB_uzCZMd1VhLuF8fwew1CXq_fYVNbP_wG6cTBzh__0WJsmhOGXB29J33nWxxFnHoAksrETsg643VPddKEx3Ls_nME_N4lH8aGFzmucaPpG_3Nl5IA65VAz8L5P7pMrOuD5M8YMEXOSxFmAKFFUMuMf7-pkyIsRkk0m2t5W3AkD4KEEn7qMz89hJXSD1XmUZHNNNgKWxvcZH-YxxTwjIFJ-ZTtHD8KFTZH1JUC37jbDAzBouquSrJsRb_SH0CDgM')"}}>
      </div>
      {/* HUD Overlay Top - Suppressed Shell logic applies: we are in a Settings sub-page, so no global nav, but we keep a structural header */}
      {/* Settings Modal (Level 3 Depth) */}
      <div className="z-50 w-[90%] max-w-2xl backdrop-blur-xl bg-surface/80 border border-primary/20 p-8 rounded shadow-[0_0_40px_rgba(142,213,255,0.15)] flex flex-col max-h-[921px] overflow-y-auto relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
      <h1 className="font-display-lg text-display-lg text-primary tracking-tight">SETTINGS</h1>
      <button className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 font-label-mono text-label-mono" type="button" data-action-id="esc-1" onClick={actions?.["esc-1"]}>
      <X className="text-[20px]" aria-hidden={true} focusable="false" />
                      ESC
                  </button>
      </div>
      {/* Difficulty / Speed */}
      <section className="mb-6">
      <div className="flex justify-between items-end mb-4">
      <h2 className="font-label-mono text-label-mono text-on-surface uppercase tracking-widest">System Velocity</h2>
      <span className="font-label-mono text-label-mono text-primary" id="speed-value">Standard</span>
      </div>
      <div className="px-2">
      <input className="w-full" id="speed-slider" max="3" min="1" type="range" defaultValue="2" />
      <div className="flex justify-between font-label-mono text-[10px] text-on-surface-variant mt-3 uppercase">
      <span>Cruise</span>
      <span>Standard</span>
      <span>Overdrive</span>
      </div>
      </div>
      </section>
      <div className="circuit-separator"></div>
      {/* Audio Settings */}
      <section className="mb-6">
      <h2 className="font-label-mono text-label-mono text-on-surface uppercase tracking-widest mb-6">Audio Output</h2>
      <div className="space-y-4">
      {/* Toggle 1 */}
      <div className="flex items-center justify-between bg-surface-container-low/50 p-4 rounded border border-surface-container-high hover:border-outline-variant transition-colors">
      <div className="flex items-center gap-4">
      <Volume2 className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-on-surface">Sound Effects (SFX)</span>
      </div>
      <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
      <input defaultChecked={true} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-surface border-4 appearance-none cursor-pointer z-10 transition-transform duration-200 ease-in-out border-surface-container-highest" id="sfx-toggle" name="toggle" type="checkbox" />
      <label className="toggle-label block overflow-hidden h-6 rounded-full bg-surface-container-highest cursor-pointer transition-colors duration-200 ease-in-out" htmlFor="sfx-toggle"></label>
      </div>
      </div>
      {/* Toggle 2 */}
      <div className="flex items-center justify-between bg-surface-container-low/50 p-4 rounded border border-surface-container-high hover:border-outline-variant transition-colors">
      <div className="flex items-center gap-4">
      <Music className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-on-surface">Synthesizer Soundtrack</span>
      </div>
      <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
      <input defaultChecked={true} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-surface border-4 appearance-none cursor-pointer z-10 transition-transform duration-200 ease-in-out border-surface-container-highest" id="music-toggle" name="toggle" type="checkbox" />
      <label className="toggle-label block overflow-hidden h-6 rounded-full bg-surface-container-highest cursor-pointer transition-colors duration-200 ease-in-out" htmlFor="music-toggle"></label>
      </div>
      </div>
      </div>
      </section>
      <div className="circuit-separator"></div>
      {/* Input Help */}
      <section className="mb-8">
      <h2 className="font-label-mono text-label-mono text-on-surface uppercase tracking-widest mb-6">Input Telemetry</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-surface-container-low p-4 rounded border border-surface-container flex items-center justify-between">
      <span className="font-body-md text-on-surface-variant">Move Lanes</span>
      <div className="flex gap-2 font-label-mono text-label-mono">
      <kbd className="bg-surface-bright px-2 py-1 rounded border border-outline-variant text-primary shadow-[0_0_10px_rgba(142,213,255,0.1)]">A</kbd>
      <kbd className="bg-surface-bright px-2 py-1 rounded border border-outline-variant text-primary shadow-[0_0_10px_rgba(142,213,255,0.1)]">D</kbd>
      </div>
      </div>
      <div className="bg-surface-container-low p-4 rounded border border-surface-container flex items-center justify-between">
      <span className="font-body-md text-on-surface-variant">Switch Docks</span>
      <kbd className="bg-surface-bright px-4 py-1 rounded border border-outline-variant text-primary font-label-mono text-label-mono shadow-[0_0_10px_rgba(142,213,255,0.1)]">SPACE</kbd>
      </div>
      </div>
      </section>
      {/* Actions */}
      <div className="mt-auto flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-4">
      <button className="flex-1 bg-surface-container border border-primary text-primary font-label-mono text-label-mono uppercase py-3 px-6 rounded hover:bg-primary hover:text-on-primary hover:shadow-[0_0_20px_rgba(142,213,255,0.4)] transition-colors duration-200 active:scale-95" type="button" data-action-id="return-to-gameplay-2" onClick={actions?.["return-to-gameplay-2"]}>
                          Return to Gameplay
                      </button>
      <button className="flex-1 bg-primary text-on-primary font-label-mono text-label-mono uppercase py-3 px-6 rounded hover:bg-primary-container hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-colors duration-200 active:scale-95 border border-transparent" type="button" data-action-id="save-preferences-3" onClick={actions?.["save-preferences-3"]}>
                          Save Preferences
                      </button>
      </div>
      <button className="text-on-surface-variant text-sm hover:text-error transition-colors mt-4 self-center font-label-mono uppercase tracking-wider text-[12px] flex items-center gap-2" type="button" data-action-id="reset-to-defaults-4" onClick={actions?.["reset-to-defaults-4"]}>
      <RotateCcw className="text-[16px]" aria-hidden={true} focusable="false" />
                      Reset to Defaults
                  </button>
      </div>
      </div>
      
    </>
  );
}
