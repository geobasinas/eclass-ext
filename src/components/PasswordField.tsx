import { useState } from 'preact/hooks';
import { Button } from './Button';
import { EyeIcon, EyeOffIcon } from './icons';
import { TextField } from './TextField';

interface Props {
  label: string;
  value: string;
  onInput: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

/** Password input with a show/hide eye toggle. */
export function PasswordField(props: Props) {
  const [visible, setVisible] = useState(false);
  const toggle = (
    <Button variant="ghost" icon title={visible ? 'Hide password' : 'Show password'}
      onClick={() => setVisible(!visible)}>
      {visible ? <EyeOffIcon /> : <EyeIcon />}
    </Button>
  );
  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      autoComplete="current-password"
      trailing={toggle}
    />
  );
}
