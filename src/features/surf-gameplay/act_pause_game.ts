import { getOrCreateRuntime } from '../signaldock-lite/signaldock-lite.store';

export function actPauseGame() {
  const runtime = getOrCreateRuntime();
  runtime.pause();
}
