import { decide, type Action } from './decide';
import { detectState, fillAndSubmit, findLoginForm, hasLoginError, loginErrorText } from './eclass';
import { clearAttempt, hasRecentAttempt, isSkipping, recordAttempt } from './loginGuard';
import { getSettings, saveSettings } from './storage';
import { isLandingPage, isOnSite, LOGIN_PATH } from './url';
import { openPassword } from './vault';
import type { Settings } from './types';

const FALLBACK_ERROR = 'Open eClass rejected the saved credentials.';

function situation(s: Settings, now: number) {
  const forced = s.forceUntil > now;
  return {
    state: detectState(document),
    armed: !!(s.username && s.secret) && (s.enabled || forced),
    forced,
    blocked: !!s.authError,
    recentAttempt: hasRecentAttempt(sessionStorage, now),
    skipping: isSkipping(sessionStorage, now),
    landing: isLandingPage(location.href, s.site),
    errorShown: hasLoginError(document),
  };
}

async function perform(action: Action, s: Settings): Promise<void> {
  if (action === 'resolved') {
    clearAttempt(sessionStorage);
    if (s.authError || s.forceUntil) await saveSettings({ authError: null, forceUntil: 0 });
  } else if (action === 'submit') {
    const form = findLoginForm(document);
    if (!form || !s.secret) return;
    const password = await openPassword(s.secret);
    recordAttempt(sessionStorage);
    if (s.forceUntil) await saveSettings({ forceUntil: 0 });
    fillAndSubmit(form, s.username, password);
  } else if (action === 'gotoLogin') {
    location.assign(`${s.site}${LOGIN_PATH}`);
  } else if (action === 'fail') {
    clearAttempt(sessionStorage);
    const message = loginErrorText(document) ?? FALLBACK_ERROR;
    await saveSettings({ authError: message, forceUntil: 0 });
  }
}

/** Entry point run on every page of the configured Open eClass site. */
export async function runAutoLogin(): Promise<void> {
  const settings = await getSettings();
  if (!settings.site || !isOnSite(location.href, settings.site)) return;
  const action = decide(situation(settings, Date.now()));
  await perform(action, settings);
}
