'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ClipboardState, NormalisedWord } from '@/types/dictionary';

export const useClipboardStore = create<ClipboardState>()(
  persist(
    (set, get) => ({
      savedWords: [],
      isOpen: false,

      addWord: (word: NormalisedWord) => {
        if (get().hasWord(word.id)) return;
        set((state) => ({ savedWords: [word, ...state.savedWords] }));
      },

      removeWord: (id: string) =>
        set((state) => ({
          savedWords: state.savedWords.filter((w) => w.id !== id),
        })),

      clearAll: () => set({ savedWords: [] }),

      togglePanel: () => set((state) => ({ isOpen: !state.isOpen })),

      closePanel: () => set({ isOpen: false }),

      hasWord: (id: string) => get().savedWords.some((w) => w.id === id),
    }),
    {
      name: 'dictationary-clipboard',
      storage: createJSONStorage(() => {
        if (typeof window === 'undefined') {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return localStorage;
      }),
      partialize: (state) => ({ savedWords: state.savedWords }),
    }
  )
);
