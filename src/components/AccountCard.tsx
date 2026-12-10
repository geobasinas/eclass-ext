import type { ComponentChildren } from 'preact';
import { hostLabel } from '@/lib/url';

interface Props {
  username: string;
  site: string;
  children?: ComponentChildren;
}

/** Saved account summary with an optional control row below it. */
export function AccountCard({ username, site, children }: Props) {
  return (
    <div class="card">
      <div class="account">
        <span class="avatar" aria-hidden="true">{username.charAt(0)}</span>
        <div class="stack" style={{ gap: 0, minWidth: 0 }}>
          <span class="account-name">{username}</span>
          <span class="muted">{hostLabel(site)}</span>
        </div>
      </div>
      {children}
    </div>
  );
}
