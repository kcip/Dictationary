'use client';

import { useRef } from 'react';
import { Spinner } from '@/components/ui/Spinner';
import { useClipboard } from '@/hooks/useClipboard';

interface SearchBarProps {
  query: string;
  onChange: (query: string) => void;
  isLoading: boolean;
}

export function SearchBar({ query, onChange, isLoading }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { savedWords, togglePanel } = useClipboard();

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="relative w-full max-w-2xl">
        {/* Search icon */}
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
          </svg>
        </span>

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search a word..."
          autoComplete="off"
          spellCheck={false}
          autoFocus
          aria-label="Search for a word"
          className="w-full pl-11 pr-12 py-4 text-lg rounded-2xl border border-slate-200 bg-white shadow-md
            text-slate-900 placeholder:text-slate-400
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            transition-shadow duration-200 hover:shadow-lg"
        />

        {/* Spinner or clear button */}
        <span className="absolute right-4 top-1/2 -translate-y-1/2">
          {isLoading ? (
            <Spinner size="sm" />
          ) : query.length > 0 ? (
            <button
              onClick={() => { onChange(''); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="text-slate-400 hover:text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
              </svg>
            </button>
          ) : null}
        </span>
      </div>

      {/* Clipboard button — only shown when words are saved */}
      {savedWords.length > 0 && (
        <button
          onClick={togglePanel}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-colors text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
          aria-label={`View clipboard with ${savedWords.length} saved words`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M4 2a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 12 2h-1.5a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3H4Zm6.5 0A1.5 1.5 0 0 1 9 3.5H7A1.5 1.5 0 0 1 5.5 2h5Z" clipRule="evenodd" />
          </svg>
          View Clipboard
          <span className="bg-green-200 text-green-800 text-xs font-bold px-1.5 py-0.5 rounded-full">
            {savedWords.length}
          </span>
        </button>
      )}
    </div>
  );
}
