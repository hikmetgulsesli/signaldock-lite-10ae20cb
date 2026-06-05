import { getOrCreateRuntime } from '../signaldock-lite/signaldock-lite.store';

export function actRestartGame() {
  const runtime = getOrCreateRuntime();
  runtime.restart();
}
