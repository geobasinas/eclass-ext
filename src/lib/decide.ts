import type { PageState } from './eclass';

export type Action = 'none' | 'resolved' | 'submit' | 'gotoLogin' | 'fail';

export interface Situation {
  state: PageState;
  /** Credentials exist and auto-login is on (or a one-shot retry is pending). */
  armed: boolean;
  /** A one-shot "Sign in now" / "Retry" was requested. */
  forced: boolean;
  /** A previous attempt already failed and nobody asked to retry. */
  blocked: boolean;
  recentAttempt: boolean;
  skipping: boolean;
  landing: boolean;
  errorShown: boolean;
}

/** Pure auto-login decision; all side effects live in the content script. */
export function decide(s: Situation): Action {
  if (s.state === 'loggedIn') return 'resolved';
  if (!s.armed || s.skipping || (s.blocked && !s.forced)) return 'none';
  if (s.state === 'loginForm') return s.recentAttempt ? 'fail' : 'submit';
  if (s.recentAttempt && s.errorShown) return 'fail';
  return s.landing && !s.recentAttempt ? 'gotoLogin' : 'none';
}
