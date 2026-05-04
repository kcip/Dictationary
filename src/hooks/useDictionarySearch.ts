'use client';

import { useState, useEffect, useRef } from 'react';
import { useDebounce } from './useDebounce';
import { fetchDefinition } from '@/lib/dictionaryApi';
import type { NormalisedWord } from '@/types/dictionary';

const MIN_QUERY_LENGTH = 2;

export function useDictionarySearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<NormalisedWord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 400);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    if (trimmed.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setIsLoading(true);
    setError(null);

    fetchDefinition(trimmed)
      .then((data) => {
        setResults(data);
        if (data.length === 0) {
          setError(`No definitions found for "${trimmed}"`);
        }
      })
      .catch((err: Error) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setResults([]);
      })
      .finally(() => setIsLoading(false));

    return () => abortRef.current?.abort();
  }, [debouncedQuery]);

  useEffect(() => {
    if (query === '') {
      setResults([]);
      setError(null);
      setIsLoading(false);
    }
  }, [query]);

  return { query, setQuery, results, isLoading, error };
}
