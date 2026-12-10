import { AccountCard } from '@/components/AccountCard';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { ExternalIcon } from '@/components/icons';
import { Switch } from '@/components/Switch';
import { clearAll, openSite, setEnabled } from '@/lib/actions';
import type { Settings } from '@/lib/types';

interface Props {
  settings: Settings;
  onEdit: () => void;
}

/** Auto-login is on. */
export function Active({ settings, onEdit }: Props) {
  return (
    <main class="screen">
      <Badge tone="on">Auto-login active</Badge>
      <AccountCard username={settings.username} site={settings.site}>
        <Switch label="Auto-login" checked onChange={setEnabled} />
      </AccountCard>
      <div class="stack">
        <Button variant="primary" full onClick={() => openSite(settings.site)}>
          <ExternalIcon /> Open eClass
        </Button>
        <Button full onClick={onEdit}>Edit credentials</Button>
        <Button variant="ghost" full onClick={clearAll}>Sign out / Clear</Button>
      </div>
    </main>
  );
}
