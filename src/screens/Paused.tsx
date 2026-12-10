import { AccountCard } from '@/components/AccountCard';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Switch } from '@/components/Switch';
import { setEnabled, signInNow } from '@/lib/actions';
import type { Settings } from '@/lib/types';

interface Props {
  settings: Settings;
  onEdit: () => void;
}

/** Credentials saved, auto-login switched off. */
export function Paused({ settings, onEdit }: Props) {
  return (
    <main class="screen">
      <Badge tone="off">Auto-login paused</Badge>
      <AccountCard username={settings.username} site={settings.site}>
        <Switch label="Auto-login" checked={false} onChange={setEnabled} />
      </AccountCard>
      <p class="muted">You won't be signed in automatically until you turn it back on.</p>
      <div class="stack">
        <Button variant="primary" full onClick={() => signInNow(settings.site)}>
          Sign in now
        </Button>
        <Button full onClick={onEdit}>Edit credentials</Button>
      </div>
    </main>
  );
}
