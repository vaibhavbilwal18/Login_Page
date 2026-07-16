import { Spinner } from '../Spinner/Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({
  loading = false,
  fullWidth = false,
  variant = 'primary',
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center rounded-xl px-4 py-3 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed';
  const variantClasses =
    variant === 'primary'
      ? 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-400 shadow-sm disabled:bg-slate-300'
      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-300';

  return (
    <button
      type="button"
      className={`${baseClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <Spinner className="h-4 w-4" />
          <span>{children}</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
