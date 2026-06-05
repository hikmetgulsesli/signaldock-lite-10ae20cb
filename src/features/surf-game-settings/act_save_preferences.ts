import { createRepo, loadPreferences } from '../signaldock-lite/signaldock-lite.repo';

export function actSavePreferences() {
  const repo = createRepo();
  const prefs = repo.loadPreferences();
  repo.savePreferences(prefs);
}
