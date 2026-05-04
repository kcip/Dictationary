import type { NormalisedWord } from '@/types/dictionary';
import { WordCard } from '@/components/WordCard';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';

interface ResultsPanelProps {
  results: NormalisedWord[];
  isLoading: boolean;
  error: string | null;
  query: string;
}

export function ResultsPanel({ results, isLoading, error, query }: ResultsPanelProps) {
  if (!query || query.trim().length < 2) return null;

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  if (error) {
    const isNotFound = error.includes('No definitions found');
    return <EmptyState message={error} isError={!isNotFound} />;
  }

  if (results.length === 0) return null;

  return (
    <section aria-live="polite" aria-label="Search results" className="w-full max-w-2xl">
      {results.map((word, i) => (
        <WordCard
          key={word.id}
          word={word}
          etymologyIndex={i}
          totalEtymologies={results.length}
        />
      ))}
    </section>
  );
}
