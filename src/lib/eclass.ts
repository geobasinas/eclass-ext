/** DOM knowledge about Open eClass 4.x pages (verified against 4.4.2). */
export type PageState = 'loggedIn' | 'loginForm' | 'loggedOut';

const LOGOUT_SELECTOR = [
  'form[action*="modules/auth/logout.php"]',
  'a[href*="modules/auth/logout.php"]',
  'a[href*="logout=yes"]',
].join(', ');

const ERROR_SELECTOR = [
  '#warning-modal .alert-warning',
  '#warning-modal .alert-danger',
  '.alert-danger',
].join(', ');

/** The username/password form (`uname` + `pass`), wherever it is rendered. */
export function findLoginForm(doc: Document): HTMLFormElement | null {
  const pass = doc.querySelector<HTMLInputElement>('form input[name="pass"]');
  const form = pass?.form ?? null;
  return form?.querySelector('input[name="uname"]') ? form : null;
}

export function detectState(doc: Document): PageState {
  if (doc.querySelector(LOGOUT_SELECTOR)) return 'loggedIn';
  return findLoginForm(doc) ? 'loginForm' : 'loggedOut';
}

export const hasLoginError = (doc: Document): boolean => !!doc.querySelector(ERROR_SELECTOR);

/** Visible text of the eClass error alert, if any. */
export function loginErrorText(doc: Document): string | null {
  return doc.querySelector(ERROR_SELECTOR)?.textContent?.trim() || null;
}

function setValue(input: HTMLInputElement, value: string): void {
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

/** Fills the form and clicks the real submit button so `submit=…` is posted too. */
export function fillAndSubmit(form: HTMLFormElement, user: string, pass: string): void {
  setValue(form.querySelector<HTMLInputElement>('input[name="uname"]')!, user);
  setValue(form.querySelector<HTMLInputElement>('input[name="pass"]')!, pass);
  const button = form.querySelector<HTMLElement>('[type="submit"]');
  if (button) button.click();
  else form.requestSubmit();
}

/** True when an event target is (inside) a logout link or logout form. */
export function isLogoutTarget(target: EventTarget | null): boolean {
  return target instanceof Element && !!target.closest(LOGOUT_SELECTOR);
}
