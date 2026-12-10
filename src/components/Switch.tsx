interface Props {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** Labeled on/off switch row. */
export function Switch({ label, checked, onChange }: Props) {
  return (
    <div class="row">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        class="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
      />
    </div>
  );
}
