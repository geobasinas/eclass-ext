import type { ComponentChildren } from 'preact';

interface Props {
  tone: 'on' | 'off' | 'error';
  children: ComponentChildren;
}

export const Badge = ({ tone, children }: Props) => (
  <span class={`badge badge-${tone}`} role="status">{children}</span>
);
