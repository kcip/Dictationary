'use client';

import { LIST_SIZE_OPTIONS, TIMER_OPTIONS } from '@/lib/game';
import { cn } from '@/lib/utils';

interface SettingsProps {
  listSize: number;
  duration: number;
  disabled: boolean;
  onListSize: (n: number) => void;
  onDuration: (seconds: number) => void;
}

export function Settings({
  listSize,
  duration,
  disabled,
  onListSize,
  onDuration,
}: SettingsProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
      <Group label="Categories">
        {LIST_SIZE_OPTIONS.map((n) => (
          <Pill
            key={n}
            active={listSize === n}
            disabled={disabled}
            onClick={() => onListSize(n)}
          >
            {n}
          </Pill>
        ))}
      </Group>

      <div className="hidden h-6 w-px bg-slate-200 sm:block" />

      <Group label="Timer">
        {TIMER_OPTIONS.map((opt) => (
          <Pill
            key={opt.seconds}
            active={duration === opt.seconds}
            disabled={disabled}
            onClick={() => onDuration(opt.seconds)}
          >
            {opt.label}
          </Pill>
        ))}
      </Group>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <div className="flex gap-1">{children}</div>
    </div>
  );
}

function Pill({
  active,
  disabled,
  onClick,
  children,
}: {
  active: boolean;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'min-w-[2.75rem] rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-40',
        active
          ? 'bg-slate-800 text-white'
          : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
      )}
    >
      {children}
    </button>
  );
}
