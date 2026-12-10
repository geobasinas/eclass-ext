import { AccountCard } from '@/components/AccountCard';
import { Alert } from '@/components/Alert';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { signInNow } from '@/lib/actions';
import type { Settings } from '@/lib/types';

interface Props {
  settings: Settings;
  onEdit: () => void;
}

/** eClass rejected the saved login; auto-login stopped to avoid a loop. */
export function AuthError({ settings, onEdit }: Props) {
  return (
    <main class="screen">
      <Badge tone="error">Sign-in failed</Badge>
      <Alert kind="error" title="Couldn't sign you in">
        {settings.authError} Auto-login is stopped until you update or retry.
      </Alert>
      <AccountCard username={settings.username} site={settings.site} />
      <div class="stack">
        <Button variant="primary" full onClick={onEdit}>Update credentials</Button>
        <Button full onClick={() => signInNow(settings.site)}>Retry</Button>
      </div>
    </main>
  );
}
