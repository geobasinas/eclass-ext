import { useState } from 'preact/hooks';
import { Header } from '@/components/Header';
import { useSettings } from '@/hooks/useSettings';
import { useTheme } from '@/hooks/useTheme';
import type { Settings, View } from '@/lib/types';
import { Active } from '@/screens/Active';
import { AuthError } from '@/screens/AuthError';
import { Edit } from '@/screens/Edit';
import { Paused } from '@/screens/Paused';
import { Setup } from '@/screens/Setup';

function pickView(s: Settings, editing: boolean): View {
  if (!s.username || !s.secret) return 'setup';
  if (editing) return 'edit';
  if (s.authError) return 'error';
  return s.enabled ? 'active' : 'paused';
}

export function App() {
  const settings = useSettings();
  const { theme, toggle } = useTheme(settings?.theme);
  const [editing, setEditing] = useState(false);
  if (!settings) return null;

  const edit = () => setEditing(true);
  const back = () => setEditing(false);
  const screens: Record<View, () => preact.JSX.Element> = {
    setup: () => <Setup />,
    active: () => <Active settings={settings} onEdit={edit} />,
    paused: () => <Paused settings={settings} onEdit={edit} />,
    error: () => <AuthError settings={settings} onEdit={edit} />,
    edit: () => <Edit settings={settings} onBack={back} />,
  };

  return (
    <>
      <Header theme={theme} onToggleTheme={toggle} />
      {screens[pickView(settings, editing)]()}
    </>
  );
}
