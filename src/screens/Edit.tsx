import { Button } from '@/components/Button';
import { CredentialsForm } from '@/components/CredentialsForm';
import { ArrowLeftIcon } from '@/components/icons';
import { clearAll } from '@/lib/actions';
import type { Settings } from '@/lib/types';

interface Props {
  settings: Settings;
  onBack: () => void;
}

/** Change site, username or password; blank password keeps the saved one. */
export function Edit({ settings, onBack }: Props) {
  const clear = () => clearAll().then(onBack);
  return (
    <main class="screen">
      <div class="row" style={{ justifyContent: 'flex-start' }}>
        <Button variant="ghost" icon title="Back" onClick={onBack}>
          <ArrowLeftIcon />
        </Button>
        <h2 class="title">Edit credentials</h2>
      </div>
      <CredentialsForm
        site={settings.site}
        username={settings.username}
        passwordOptional
        submitLabel="Save changes"
        onDone={onBack}
      />
      <Button variant="ghost" full onClick={clear}>Clear saved credentials</Button>
    </main>
  );
}
