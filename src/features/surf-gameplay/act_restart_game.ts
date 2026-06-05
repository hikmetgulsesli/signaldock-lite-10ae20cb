import { getOrCreateRuntime } from '../signaldock-lite/signaldock-lite.store';

export function actRestartGame(): void {
  const runtime = getOrCreateRuntime();
  runtime.restart();
}
