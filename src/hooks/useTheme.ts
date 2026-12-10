import { useEffect } from 'preact/hooks';
import { saveSettings } from '@/lib/storage';
import type { Theme } from '@/lib/types';

const systemTheme = (): Theme =>
  matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

/** Applies the saved theme (or the OS one) and returns a persisting toggle. */
export function useTheme(saved: Theme | null | undefined) {
  const theme = saved ?? systemTheme();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggle = () => saveSettings({ theme: theme === 'dark' ? 'light' : 'dark' });
  return { theme, toggle };
}
