import { LoaderCircle } from 'lucide-react';

interface SpinnerProps {
  className?: string;
}

export function Spinner({ className = 'h-5 w-5' }: SpinnerProps) {
  return <LoaderCircle className={`animate-spin ${className}`} aria-hidden="true" />;
}
