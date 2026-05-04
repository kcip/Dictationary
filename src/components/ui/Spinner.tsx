import { cn } from '@/lib/utils';

interface SpinnerProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Spinner({ className, size = 'md' }: SpinnerProps) {
  return (
    <span
      aria-label="Loading"
      className={cn(
        'inline-block rounded-full border-2 border-slate-200 border-t-blue-600 animate-spin',
        size === 'sm' ? 'w-4 h-4' : 'w-5 h-5',
        className
      )}
    />
  );
}
