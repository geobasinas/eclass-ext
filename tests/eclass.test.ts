import { beforeEach, describe, expect, it, vi } from 'vitest';
import { detectState, fillAndSubmit, findLoginForm, hasLoginError, isLogoutTarget } from '@/lib/eclass';

// Trimmed from eclass.uniwa.gr (Open eClass 4.4.2).
const LOGIN_FORM = `
  <form class='form-horizontal' action='https://eclass.uniwa.gr/?login_page=1' method='post'>
    <input id='username_id' type='text' name='uname' />
    <input id='password_id' type='password' name='pass' />
    <input class='btn login-form-submit' type='submit' name='submit' value='Είσοδος'>
  </form>`;
const ERROR_MODAL = `<div class='modal show' id='warning-modal'>
  <div class='alert alert-warning'><span>Τα στοιχεία δεν αναγνωρίζονται.</span></div></div>`;
const LOGGED_IN = `<form id='logoutForm' method='post' action='/modules/auth/logout.php'>
  <button id='out' type='submit'>Έξοδος</button></form>`;

const page = (html: string) => (document.body.innerHTML = html);

describe('Open eClass page detection', () => {
  beforeEach(() => page(''));

  it('recognises each state', () => {
    page(LOGIN_FORM);
    expect(detectState(document)).toBe('loginForm');
    page(LOGGED_IN);
    expect(detectState(document)).toBe('loggedIn');
    page('<h1>Αρχική Σελίδα</h1>');
    expect(detectState(document)).toBe('loggedOut');
  });

  it('spots the login error alert', () => {
    page(LOGIN_FORM);
    expect(hasLoginError(document)).toBe(false);
    page(ERROR_MODAL + LOGIN_FORM);
    expect(hasLoginError(document)).toBe(true);
  });

  it('fills uname/pass and clicks the real submit button', () => {
    page(LOGIN_FORM);
    const form = findLoginForm(document)!;
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    form.addEventListener('submit', onSubmit);
    fillAndSubmit(form, 'ice123', 's3cret');
    expect((form.elements.namedItem('uname') as HTMLInputElement).value).toBe('ice123');
    expect((form.elements.namedItem('pass') as HTMLInputElement).value).toBe('s3cret');
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('recognises logout targets', () => {
    page(LOGGED_IN + '<a id="other" href="/main/portfolio.php">x</a>');
    expect(isLogoutTarget(document.getElementById('out'))).toBe(true);
    expect(isLogoutTarget(document.getElementById('other'))).toBe(false);
  });
});
