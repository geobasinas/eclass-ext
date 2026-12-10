import { describe, expect, it } from 'vitest';
import { hostLabel, isLandingPage, isOnSite, matchPattern, normalizeSite, originPattern } from '@/lib/url';

describe('normalizeSite', () => {
  it.each([
    ['eclass.uniwa.gr', 'https://eclass.uniwa.gr'],
    ['https://eclass.uniwa.gr/', 'https://eclass.uniwa.gr'],
    ['eclass.uniwa.gr/main/login_form.php', 'https://eclass.uniwa.gr'],
    ['https://eclass.uniwa.gr/?login_page=1', 'https://eclass.uniwa.gr'],
    ['http://uni.gr/eclass/modules/auth/logout.php', 'http://uni.gr/eclass'],
    ['  https://x.edu.gr/index.php  ', 'https://x.edu.gr'],
  ])('%s -> %s', (input, expected) => {
    expect(normalizeSite(input)).toBe(expected);
  });

  it('rejects junk', () => {
    expect(normalizeSite('')).toBeNull();
    expect(normalizeSite('not a url')).toBeNull();
    expect(normalizeSite('intranet')).toBeNull();
  });
});

describe('matching', () => {
  const site = 'https://eclass.uniwa.gr';

  it('builds permission and match patterns', () => {
    expect(originPattern('http://uni.gr/eclass')).toBe('http://uni.gr/*');
    expect(matchPattern('http://uni.gr/eclass')).toBe('http://uni.gr/eclass/*');
  });

  it('matches only the configured site', () => {
    expect(isOnSite(`${site}/main/portfolio.php`, site)).toBe(true);
    expect(isOnSite(`${site}?login_page=1`, site)).toBe(true);
    expect(isOnSite('https://eclass.uniwa.gr.evil.com/', site)).toBe(false);
  });

  it('detects the landing page', () => {
    expect(isLandingPage(`${site}/`, site)).toBe(true);
    expect(isLandingPage(`${site}/index.php`, site)).toBe(true);
    expect(isLandingPage(`${site}/?login_page=1`, site)).toBe(true);
    expect(isLandingPage(`${site}/main/portfolio.php`, site)).toBe(false);
  });

  it('labels hosts', () => {
    expect(hostLabel('http://uni.gr/eclass')).toBe('uni.gr/eclass');
  });
});
