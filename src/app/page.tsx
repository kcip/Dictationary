'use client';

import { useScattergories } from '@/hooks/useScattergories';
import { LetterDie } from '@/components/scattergories/LetterDie';
import { Timer } from '@/components/scattergories/Timer';
import { CategoryList } from '@/components/scattergories/CategoryList';
import { Settings } from '@/components/scattergories/Settings';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const game = useScattergories({ listSize: 12, duration: 120 });

  return (
    <div className="min-h-screen">
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-10 sm:py-14">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Scatter<span className="text-orange-500">categories</span>
          </h1>
          <p className="mt-2 text-slate-500">
            Roll a letter, beat the clock, and name something in every category.
          </p>
        </header>

        {/* Letter + Timer */}
        <section className="mb-7 flex w-full items-center justify-center gap-8 sm:gap-12">
          <LetterDie letter={game.letter} />
          <Timer
            label={game.timeLabel}
            progress={game.progress}
            running={game.running}
            finished={game.finished}
          />
        </section>

        {/* Timer controls */}
        <section className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {game.running ? (
            <Button variant="ghost" size="lg" onClick={game.pause}>
              ⏸ Pause
            </Button>
          ) : (
            <Button size="lg" onClick={game.start}>
              {game.finished ? '↻ Restart timer' : '▶ Start timer'}
            </Button>
          )}
          <Button variant="ghost" size="lg" onClick={game.resetTimer}>
            Reset
          </Button>
          <Button variant="ghost" size="lg" onClick={game.newLetter}>
            🎲 New letter
          </Button>
          <Button variant="ghost" size="lg" onClick={game.newRound}>
            ✦ New game
          </Button>
        </section>

        {/* Settings */}
        <section className="mb-8 w-full">
          <Settings
            listSize={game.settings.listSize}
            duration={game.settings.duration}
            disabled={game.running}
            onListSize={(listSize) => {
              game.setSettings((s) => ({ ...s, listSize }));
              game.newList(listSize);
            }}
            onDuration={(duration) =>
              game.setSettings((s) => ({ ...s, duration }))
            }
          />
        </section>

        {/* Category list */}
        <section className="w-full">
          <CategoryList categories={game.categories} />
        </section>

        <footer className="mt-10 text-center text-xs text-slate-400">
          Inspired by the classic Scattergories party game · all answers must
          start with the rolled letter.
        </footer>
      </main>
    </div>
  );
}
