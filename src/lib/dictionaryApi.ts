import type { DictionaryApiResponse, DictionaryApiError, NormalisedWord } from '@/types/dictionary';

function normalise(entries: DictionaryApiResponse): NormalisedWord[] {
  return entries.map((entry, index) => {
    const phoneticText =
      entry.phonetic ??
      entry.phonetics.find((p) => p.text)?.text ??
      null;

    const audioUrl =
      entry.phonetics.find((p) => p.audio && p.audio.length > 0)?.audio ?? null;

    return {
      id: `${entry.word.toLowerCase()}-${index}`,
      word: entry.word,
      phoneticText,
      audioUrl,
      meanings: entry.meanings,
      sourceUrls: entry.sourceUrls,
    };
  });
}

export async function fetchDefinition(word: string): Promise<NormalisedWord[]> {
  const res = await fetch(`/api/dictionary?word=${encodeURIComponent(word)}`);

  if (res.status === 404) {
    return [];
  }

  if (!res.ok) {
    const body: Partial<DictionaryApiError> = await res.json().catch(() => ({}));
    throw new Error(body.message ?? 'Failed to fetch definition');
  }

  const data: DictionaryApiResponse = await res.json();
  return normalise(data);
}
