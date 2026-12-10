import type { ComponentChildren } from 'preact';
import { AlertIcon, LockIcon } from './icons';

interface Props {
  kind?: 'info' | 'error';
  title?: string;
  children: ComponentChildren;
}

/** Inline banner: lock note for info, warning triangle for errors. */
export function Alert({ kind = 'info', title, children }: Props) {
  const strong = kind === 'error';
  return (
    <div class={strong ? 'alert alert-strong' : 'alert'} role={strong ? 'alert' : 'note'}>
      {strong ? <AlertIcon /> : <LockIcon />}
      <div>
        {title && <p class="alert-title">{title}</p>}
        <p class={strong ? undefined : 'muted'}>{children}</p>
      </div>
    </div>
  );
}
