interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
}

export function Checkbox({ id, checked, onChange, label, disabled = false }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 text-sm text-slate-600">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-400"
        disabled={disabled}
      />
      <span>{label}</span>
    </label>
  );
}
