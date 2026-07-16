import { Eye, EyeOff, Lock } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../Input/Input';

interface PasswordInputProps {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  onBlur?: () => void;
}

export function PasswordInput({ id, label, value, onChange, error, placeholder, disabled, onBlur }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Input
      id={id}
      label={label}
      type={showPassword ? 'text' : 'password'}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      error={error}
      disabled={disabled}
      onBlur={onBlur}
      icon={<Lock className="h-4 w-4 text-slate-400" />}
      endIcon={
        <button
          type="button"
          className="pointer-events-auto rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300"
          onClick={() => setShowPassword((state) => !state)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  );
}
