import { browser } from 'wxt/browser';
import { getSettings } from './storage';
import { matchPattern, originPattern } from './url';

const SCRIPT_ID = 'eclass-autologin';
const SCRIPT_FILE = 'content-scripts/autologin.js';

let queue: Promise<void> = Promise.resolve();

async function register(): Promise<void> {
  const { site } = await getSettings();
  const existing = await browser.scripting.getRegisteredContentScripts({ ids: [SCRIPT_ID] });
  if (existing.length) await browser.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] });
  if (!site) return;
  const granted = await browser.permissions.contains({ origins: [originPattern(site)] });
  if (!granted) return;
  await browser.scripting.registerContentScripts([
    { id: SCRIPT_ID, matches: [matchPattern(site)], js: [SCRIPT_FILE], runAt: 'document_idle' },
  ]);
}

/** (Re)registers the auto-login script for the configured site, one sync at a time. */
export function syncRegistration(): Promise<void> {
  queue = queue.then(register).catch((err) => console.error('[eclass-ext]', err));
  return queue;
}
