'use client';

import { useDictionarySearch } from '@/hooks/useDictionarySearch';
import { SearchBar } from '@/components/SearchBar';
import { ResultsPanel } from '@/components/ResultsPanel';
import { ClipboardPanel } from '@/components/ClipboardPanel';

export default function Home() {
  const { query, setQuery, results, isLoading, error } = useDictionarySearch();

  const hasResults = results.length > 0 || isLoading || (error !== null && query.trim().length >= 2);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero / search area */}
      <main
        className={`flex flex-col items-center transition-all duration-500 ${
          hasResults
            ? 'pt-8 pb-4 px-4'
            : 'flex-1 justify-center px-4 pb-24'
        }`}
      >
        {!hasResults && (
          <div className="mb-8 text-center">
            <h1 className="text-5xl font-bold text-slate-900 tracking-tight font-serif mb-2">
              Dictationary
            </h1>
            <p className="text-slate-500 text-base">
              Search any word to get its definition, pronunciation, and more.
            </p>
          </div>
        )}

        {hasResults && (
          <h1 className="text-2xl font-bold text-slate-900 font-serif mb-5 self-start max-w-2xl w-full">
            Dictationary
          </h1>
        )}

        <SearchBar query={query} onChange={setQuery} isLoading={isLoading} />

        {hasResults && (
          <div className="w-full max-w-2xl mt-6">
            <ResultsPanel
              results={results}
              isLoading={isLoading}
              error={error}
              query={query}
            />
          </div>
        )}
      </main>

      <ClipboardPanel />
    </div>
  );
}
