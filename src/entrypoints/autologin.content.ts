import { defineContentScript } from 'wxt/utils/define-content-script';
import { runAutoLogin } from '@/lib/autologin';
import { watchLogout } from '@/lib/logoutWatch';

/** Registered at runtime by the background, only for the user's configured site. */
export default defineContentScript({
  registration: 'runtime',
  matches: [],
  runAt: 'document_idle',
  main() {
    watchLogout();
    runAutoLogin().catch((err) => console.error('[eclass-ext]', err));
  },
});
