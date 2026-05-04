'use client';

import { useClipboardStore } from '@/store/clipboardStore';

export function useClipboard() {
  return useClipboardStore((state) => ({
    savedWords: state.savedWords,
    isOpen: state.isOpen,
    addWord: state.addWord,
    removeWord: state.removeWord,
    clearAll: state.clearAll,
    togglePanel: state.togglePanel,
    closePanel: state.closePanel,
    hasWord: state.hasWord,
  }));
}
