'use client';

import { cn } from '@/lib/utils';

interface TimerProps {
  label: string;
  progress: number; // 1 -> 0
  running: boolean;
  finished: boolean;
}

export function Timer({ label, progress, running, finished }: TimerProps) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * progress;

  const low = progress <= 0.2 && !finished;
  const stroke = finished
    ? '#ef4444'
    : low
      ? '#f97316'
      : '#0ea5e9';

  return (
    <div className="relative flex h-32 w-32 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - dash}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className={cn(
            'text-3xl font-bold tabular-nums',
            finished ? 'text-red-500' : low ? 'text-orange-500' : 'text-slate-800',
            running && low && 'animate-pulse'
          )}
        >
          {label}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          {finished ? "Time's up" : running ? 'Running' : 'Paused'}
        </span>
      </div>
    </div>
  );
}
