import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id: string;
  error?: string;
  icon?: ReactNode;
  endIcon?: ReactNode;
}

export function Input({ label, id, error, icon, endIcon, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label ? (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>
      ) : null}
      <div className="relative">
        <div className={`flex items-center rounded-2xl border bg-white px-3 py-3 shadow-sm transition focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-200 ${error ? 'border-rose-400' : 'border-slate-200'}`}>
          {icon ? <span className="mr-3 text-slate-400">{icon}</span> : null}
          <input
            id={id}
            className={`w-full bg-transparent text-sm outline-none disabled:cursor-not-allowed disabled:bg-slate-50 ${endIcon ? 'pr-11' : ''} ${className}`}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            {...props}
          />
        </div>
        {endIcon ? (
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            {endIcon}
          </div>
        ) : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-rose-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
