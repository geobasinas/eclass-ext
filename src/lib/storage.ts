import { browser } from 'wxt/browser';
import { DEFAULTS, type Settings } from './types';

const KEYS = Object.keys(DEFAULTS) as (keyof Settings)[];
const CREDENTIAL_KEYS = ['site', 'username', 'secret', 'authError', 'forceUntil', 'cryptoKey'];

export async function getSettings(): Promise<Settings> {
  const stored = await browser.storage.local.get(KEYS);
  return { ...DEFAULTS, ...stored } as Settings;
}

export function saveSettings(patch: Partial<Settings>): Promise<void> {
  return browser.storage.local.set(patch);
}

/** Removes the saved login (and its key) but keeps preferences like theme. */
export function clearCredentials(): Promise<void> {
  return browser.storage.local.remove(CREDENTIAL_KEYS);
}

export function onSettingsChange(callback: () => void): () => void {
  const listener = (_changes: unknown, area: string) => {
    if (area === 'local') callback();
  };
  browser.storage.onChanged.addListener(listener);
  return () => browser.storage.onChanged.removeListener(listener);
}
