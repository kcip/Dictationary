'use client';

interface LetterDieProps {
  letter: string;
}

export function LetterDie({ letter }: LetterDieProps) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700/70 mb-2">
        Your letter
      </span>
      <div
        key={letter}
        className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-orange-500/30 animate-[pop_0.25s_ease-out]"
      >
        <span className="text-7xl font-black text-white drop-shadow-sm select-none">
          {letter || '?'}
        </span>
      </div>
    </div>
  );
}
