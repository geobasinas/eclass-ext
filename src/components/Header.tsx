import { Button } from './Button';
import { MoonIcon, SunIcon } from './icons';
import type { Theme } from '@/lib/types';

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

/** Compact popup header: title on the left, light/dark toggle on the right. */
export function Header({ theme, onToggleTheme }: Props) {
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <header class="header">
      <h1 class="title">eclass ext</h1>
      <Button variant="ghost" icon onClick={onToggleTheme} title={`Switch to ${next} mode`}>
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </Button>
    </header>
  );
}
