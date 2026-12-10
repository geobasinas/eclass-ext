import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { requestAccess, saveCredentials } from '@/lib/actions';
import type { Settings } from '@/lib/types';
import { normalizeSite } from '@/lib/url';
import { Button } from './Button';
import { PasswordField } from './PasswordField';
import { TextField } from './TextField';

interface Props {
  site?: string;
  username?: string;
  passwordOptional?: boolean;
  submitLabel: string;
  extra?: Partial<Settings>;
  note?: ComponentChildren;
  onDone?: () => void;
}

/** Site URL + username + password form shared by Setup and Edit. */
export function CredentialsForm(props: Props) {
  const [site, setSite] = useState(props.site ?? '');
  const [username, setUsername] = useState(props.username ?? '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (event: Event) => {
    event.preventDefault();
    const normalized = normalizeSite(site);
    if (!normalized) return setError('Enter a valid Open eClass site URL.');
    if (!username.trim() || (!props.passwordOptional && !password)) {
      return setError('Username and password are required.');
    }
    const access = requestAccess(normalized); // first call: keeps the user gesture
    setBusy(true);
    const saved = saveCredentials(normalized, username.trim(), password, props.extra);
    Promise.all([access, saved])
      .then(([granted]) => (granted ? props.onDone?.() : setError(`Allow access to ${normalized} so auto-login can run.`)))
      .catch((err) => setError(String(err)))
      .finally(() => setBusy(false));
  };

  return (
    <form class="stack" onSubmit={submit}>
      <TextField label="Site URL" value={site} onInput={setSite} type="url"
        placeholder="https://eclass.uniwa.gr" required />
      <TextField label="Username" value={username} onInput={setUsername}
        autoComplete="username" placeholder="e.g. ice12345" required />
      <PasswordField label={props.passwordOptional ? 'New password (optional)' : 'Password'}
        value={password} onInput={setPassword} required={!props.passwordOptional}
        placeholder={props.passwordOptional ? 'Leave blank to keep current' : ''} />
      {error && <p class="form-error" role="alert">{error}</p>}
      {props.note}
      <Button variant="primary" type="submit" full disabled={busy}>{props.submitLabel}</Button>
    </form>
  );
}
