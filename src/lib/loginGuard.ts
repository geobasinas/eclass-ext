/** Per-tab loop protection, backed by the page's sessionStorage. */
const ATTEMPT_KEY = 'eclassExt.attempt';
const SKIP_KEY = 'eclassExt.skipUntil';

/** An auto-login counts as "just happened" for this long. */
export const ATTEMPT_WINDOW_MS = 20_000;
/** After an explicit logout, stay logged out for this long. */
export const LOGOUT_SKIP_MS = 120_000;

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const readNumber = (store: Store, key: string): number =>
  Number(store.getItem(key)) || 0;

export function recordAttempt(store: Store, now = Date.now()): void {
  store.setItem(ATTEMPT_KEY, String(now));
}

export function hasRecentAttempt(store: Store, now = Date.now()): boolean {
  const at = readNumber(store, ATTEMPT_KEY);
  return at > 0 && now - at < ATTEMPT_WINDOW_MS;
}

export function clearAttempt(store: Store): void {
  store.removeItem(ATTEMPT_KEY);
}

export function setLogoutSkip(store: Store, now = Date.now()): void {
  store.setItem(SKIP_KEY, String(now + LOGOUT_SKIP_MS));
}

export function isSkipping(store: Store, now = Date.now()): boolean {
  return readNumber(store, SKIP_KEY) > now;
}
