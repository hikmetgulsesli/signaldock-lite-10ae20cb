import { getOrCreateRuntime } from '../signaldock-lite/signaldock-lite.store';

export function actStartGame(): void {
  const runtime = getOrCreateRuntime();
  runtime.start();
}
