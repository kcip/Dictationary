'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { formatTime, randomCategories, randomLetter } from '@/lib/game';

export interface GameSettings {
  listSize: number;
  duration: number; // seconds
}

export function useScattergories(initial: GameSettings) {
  const [settings, setSettings] = useState<GameSettings>(initial);
  const [letter, setLetter] = useState('');
  const [categories, setCategories] = useState<string[]>([]);

  const [secondsLeft, setSecondsLeft] = useState(initial.duration);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const newLetter = useCallback(() => {
    setLetter((prev) => randomLetter(prev));
  }, []);

  const newList = useCallback(
    (count?: number) => {
      setCategories(randomCategories(count ?? settings.listSize));
    },
    [settings.listSize]
  );

  // Roll a fresh letter + list and reset the clock.
  const newRound = useCallback(() => {
    setLetter((prev) => randomLetter(prev));
    setCategories(randomCategories(settings.listSize));
    setSecondsLeft(settings.duration);
    setRunning(false);
    setFinished(false);
  }, [settings.listSize, settings.duration]);

  // Seed the very first round on mount.
  useEffect(() => {
    setLetter(randomLetter());
    setCategories(randomCategories(initial.listSize));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Countdown loop.
  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const start = useCallback(() => {
    if (finished) setSecondsLeft(settings.duration);
    setFinished(false);
    setRunning(true);
  }, [finished, settings.duration]);

  const pause = useCallback(() => setRunning(false), []);

  const resetTimer = useCallback(() => {
    setRunning(false);
    setFinished(false);
    setSecondsLeft(settings.duration);
  }, [settings.duration]);

  // Keep the displayed clock in sync when the duration setting changes
  // while the timer is idle.
  useEffect(() => {
    if (!running && !finished) setSecondsLeft(settings.duration);
  }, [settings.duration, running, finished]);

  return {
    settings,
    setSettings,
    letter,
    categories,
    secondsLeft,
    timeLabel: formatTime(secondsLeft),
    running,
    finished,
    progress: settings.duration ? secondsLeft / settings.duration : 0,
    newLetter,
    newList,
    newRound,
    start,
    pause,
    resetTimer,
  };
}
