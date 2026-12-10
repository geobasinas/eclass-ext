import type { ComponentChildren } from 'preact';

interface Props {
  label: string;
  value: string;
  onInput: (value: string) => void;
  type?: 'text' | 'password' | 'url';
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  /** Extra control rendered inside the input box (e.g. eye toggle). */
  trailing?: ComponentChildren;
}

export function TextField({ label, onInput, trailing, type = 'text', ...input }: Props) {
  return (
    <label class="field">
      {label}
      <span class="input-wrap">
        <input
          // Preact narrows `type` per role; all three are plain text inputs here.
          type={type as 'text'}
          spellcheck={false}
          {...input}
          onInput={(e) => onInput(e.currentTarget.value)}
        />
        {trailing}
      </span>
    </label>
  );
}
