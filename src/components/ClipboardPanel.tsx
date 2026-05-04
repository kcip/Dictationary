'use client';

import { useClipboard } from '@/hooks/useClipboard';
import { ClipboardWordCard } from '@/components/ClipboardWordCard';

export function ClipboardPanel() {
  const { savedWords, isOpen, closePanel, clearAll } = useClipboard();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closePanel}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Saved words clipboard"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Clipboard</h2>
            <p className="text-sm text-slate-500">
              {savedWords.length} {savedWords.length === 1 ? 'word' : 'words'} saved
            </p>
          </div>
          <div className="flex items-center gap-2">
            {savedWords.length > 0 && (
              <button
                onClick={clearAll}
                className="text-sm text-red-500 hover:text-red-700 px-2 py-1 rounded-md hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                Clear all
              </button>
            )}
            <button
              onClick={closePanel}
              aria-label="Close clipboard"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Word list */}
        <div className="flex-1 overflow-y-auto px-5">
          {savedWords.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <span className="text-5xl mb-4">📋</span>
              <p className="text-slate-500 text-sm">No words saved yet.</p>
              <p className="text-slate-400 text-xs mt-1">
                Search for a word and click Save.
              </p>
            </div>
          ) : (
            <ul aria-label="Saved words list">
              {savedWords.map((word) => (
                <ClipboardWordCard key={word.id} word={word} />
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
}
