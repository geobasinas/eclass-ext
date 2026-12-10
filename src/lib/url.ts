/** Paths that belong to Open eClass itself, never to the install's base path. */
const ECLASS_PATHS = /\/(main|modules|courses|index\.php|\?).*$/;

export const LOGIN_PATH = '/main/login_form.php';

/** Turns user input like "eclass.uniwa.gr/main/login_form.php" into "https://eclass.uniwa.gr". */
export function normalizeSite(input: string): string | null {
  let text = input.trim();
  if (!text) return null;
  if (!/^https?:\/\//i.test(text)) text = `https://${text}`;
  try {
    const url = new URL(text);
    if (!url.hostname.includes('.') && url.hostname !== 'localhost') return null;
    const path = url.pathname.replace(ECLASS_PATHS, '').replace(/\/+$/, '');
    return `${url.origin}${path}`;
  } catch {
    return null;
  }
}

/** Host permission pattern, e.g. "https://eclass.uniwa.gr/*". */
export const originPattern = (site: string): string => `${new URL(site).origin}/*`;

/** Content script match pattern scoped to the install's base path. */
export const matchPattern = (site: string): string => `${site}/*`;

export function isOnSite(href: string, site: string): boolean {
  return href === site || href.startsWith(`${site}/`) || href.startsWith(`${site}?`);
}

/** True for the landing page: "/", "/index.php" or "/?…" under the site. */
export function isLandingPage(href: string, site: string): boolean {
  if (!isOnSite(href, site)) return false;
  const rest = href.slice(site.length).replace(/[?#].*$/, '');
  return rest === '' || rest === '/' || rest === '/index.php';
}

export const isLoginPage = (href: string): boolean => href.includes(LOGIN_PATH);

export function hostLabel(site: string): string {
  const url = new URL(site);
  return `${url.host}${url.pathname.replace(/\/$/, '')}`;
}
