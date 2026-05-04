import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full',
        'bg-blue-100 text-blue-700',
        className
      )}
    >
      {children}
    </span>
  );
}
