import { getOrCreateRuntime } from '../signaldock-lite/signaldock-lite.store';

export function actStartGame() {
  const runtime = getOrCreateRuntime();
  runtime.start();
}
