import { useEffect, useState } from 'preact/hooks';
import { getSettings, onSettingsChange } from '@/lib/storage';
import type { Settings } from '@/lib/types';

/** Live view of browser.storage.local settings (null while loading). */
export function useSettings(): Settings | null {
  const [settings, setSettings] = useState<Settings | null>(null);
  useEffect(() => {
    const load = () => void getSettings().then(setSettings);
    load();
    return onSettingsChange(load);
  }, []);
  return settings;
}
