import type { ComponentChildren } from 'preact';

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: boolean;
  full?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  title?: string;
  onClick?: () => void;
  children: ComponentChildren;
}

export function Button({ variant = 'secondary', icon, full, type = 'button', ...rest }: Props) {
  const classes = ['btn', `btn-${variant}`, icon && 'btn-icon', full && 'btn-full'];
  return (
    <button
      type={type}
      class={classes.filter(Boolean).join(' ')}
      aria-label={rest.title}
      {...rest}
    />
  );
}
