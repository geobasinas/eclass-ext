import { isLogoutTarget } from './eclass';
import { setLogoutSkip } from './loginGuard';

/** Remembers explicit logouts so we don't log straight back in on the redirect. */
export function watchLogout(): void {
  const mark = (event: Event) => {
    if (isLogoutTarget(event.target)) setLogoutSkip(sessionStorage);
  };
  document.addEventListener('click', mark, true);
  document.addEventListener('submit', mark, true);
}
