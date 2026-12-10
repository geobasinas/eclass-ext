import { describe, expect, it } from 'vitest';
import { decide, type Situation } from '@/lib/decide';
import {
  ATTEMPT_WINDOW_MS, clearAttempt, hasRecentAttempt, isSkipping, LOGOUT_SKIP_MS,
  recordAttempt, setLogoutSkip,
} from '@/lib/loginGuard';

describe('loginGuard', () => {
  it('tracks recent attempts within the window', () => {
    const store = new Map<string, string>();
    const s = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    };
    recordAttempt(s, 1000);
    expect(hasRecentAttempt(s, 1000 + ATTEMPT_WINDOW_MS - 1)).toBe(true);
    expect(hasRecentAttempt(s, 1000 + ATTEMPT_WINDOW_MS)).toBe(false);
    clearAttempt(s);
    expect(hasRecentAttempt(s, 1001)).toBe(false);
    setLogoutSkip(s, 0);
    expect(isSkipping(s, LOGOUT_SKIP_MS - 1)).toBe(true);
    expect(isSkipping(s, LOGOUT_SKIP_MS)).toBe(false);
  });
});

describe('decide', () => {
  const base: Situation = {
    state: 'loginForm', armed: true, forced: false, blocked: false,
    recentAttempt: false, skipping: false, landing: false, errorShown: false,
  };
  const d = (patch: Partial<Situation>) => decide({ ...base, ...patch });

  it('submits on the login form', () => expect(d({})).toBe('submit'));
  it('resolves when logged in', () => expect(d({ state: 'loggedIn' })).toBe('resolved'));
  it('fails instead of looping', () => expect(d({ recentAttempt: true })).toBe('fail'));
  it('fails on an error shown after an attempt', () =>
    expect(d({ state: 'loggedOut', recentAttempt: true, errorShown: true })).toBe('fail'));
  it('goes to the login page from the landing page', () =>
    expect(d({ state: 'loggedOut', landing: true })).toBe('gotoLogin'));
  it('stays put elsewhere when logged out', () => expect(d({ state: 'loggedOut' })).toBe('none'));
  it('respects pause, logout skip and stored errors', () => {
    expect(d({ armed: false })).toBe('none');
    expect(d({ skipping: true })).toBe('none');
    expect(d({ blocked: true })).toBe('none');
    expect(d({ blocked: true, forced: true })).toBe('submit');
  });
});
