import { getOrCreateRuntime } from '../signaldock-lite/signaldock-lite.store';

export function actPauseGame(): void {
  const runtime = getOrCreateRuntime();
  runtime.pause();
}
