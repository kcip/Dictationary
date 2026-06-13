import { CATEGORIES } from '@/data/categories';

// Classic Scattergories uses a 20-sided letter die that excludes the
// hardest letters (no Q, U, V, W, X, Y, Z, J, K). We keep a friendly pool.
export const LETTER_POOL = 'ABCDEFGHILMNOPRST'.split('');

export const TIMER_OPTIONS = [
  { label: '1:00', seconds: 60 },
  { label: '1:30', seconds: 90 },
  { label: '2:00', seconds: 120 },
  { label: '2:30', seconds: 150 },
  { label: '3:00', seconds: 180 },
];

export const LIST_SIZE_OPTIONS = [10, 12, 15, 20];

export function randomLetter(exclude?: string): string {
  const pool = exclude ? LETTER_POOL.filter((l) => l !== exclude) : LETTER_POOL;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Draw `count` unique categories at random (Fisher–Yates partial shuffle).
export function randomCategories(count: number): string[] {
  const pool = [...CATEGORIES];
  const n = Math.min(count, pool.length);
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}

export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
