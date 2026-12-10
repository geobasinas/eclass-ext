import { browser } from 'wxt/browser';
import { clearCredentials, saveSettings } from './storage';
import { LOGIN_PATH, originPattern } from './url';
import { sealPassword } from './vault';
import type { Settings } from './types';

const FORCE_WINDOW_MS = 60_000;

/** Must be called synchronously inside a click/submit handler (user gesture). */
export function requestAccess(site: string): Promise<boolean> {
  return browser.permissions.request({ origins: [originPattern(site)] });
}

export async function saveCredentials(
  site: string,
  username: string,
  password: string,
  extra: Partial<Settings> = {},
): Promise<void> {
  const patch: Partial<Settings> = { site, username, authError: null, ...extra };
  if (password) patch.secret = await sealPassword(password);
  await saveSettings(patch);
}

export async function openSite(site: string, path = ''): Promise<void> {
  await browser.tabs.create({ url: `${site}${path}` });
}

/** One-shot login even when paused or after an auth error. */
export async function signInNow(site: string): Promise<void> {
  await saveSettings({ authError: null, forceUntil: Date.now() + FORCE_WINDOW_MS });
  await openSite(site, LOGIN_PATH);
  window.close();
}

export const setEnabled = (enabled: boolean) => saveSettings({ enabled });

export const clearAll = () => clearCredentials();
