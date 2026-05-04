'use client';

import type { NormalisedWord } from '@/types/dictionary';
import { PhoneticDisplay } from '@/components/PhoneticDisplay';
import { MeaningsList } from '@/components/MeaningsList';
import { Button } from '@/components/ui/Button';
import { useClipboard } from '@/hooks/useClipboard';

interface WordCardProps {
  word: NormalisedWord;
  etymologyIndex?: number;
  totalEtymologies?: number;
}

export function WordCard({ word, etymologyIndex = 0, totalEtymologies = 1 }: WordCardProps) {
  const { addWord, removeWord, hasWord } = useClipboard();
  const saved = hasWord(word.id);

  function handleToggleSave() {
    if (saved) {
      removeWord(word.id);
    } else {
      addWord(word);
    }
  }

  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          {totalEtymologies > 1 && (
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">
              Etymology {etymologyIndex + 1}
            </p>
          )}
          <h2 className="text-3xl font-bold text-slate-900 font-serif">{word.word}</h2>
          <PhoneticDisplay phoneticText={word.phoneticText} audioUrl={word.audioUrl} />
        </div>
        <Button
          variant={saved ? 'saved' : 'primary'}
          size="sm"
          onClick={handleToggleSave}
          aria-label={saved ? `Remove ${word.word} from clipboard` : `Save ${word.word} to clipboard`}
          className="shrink-0 mt-1"
        >
          {saved ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
              </svg>
              Saved
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M2 3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10.586a.5.5 0 0 1-.854.353L8 9.207l-5.146 4.732A.5.5 0 0 1 2 13.586V3Z" />
              </svg>
              Save
            </>
          )}
        </Button>
      </div>
      <MeaningsList meanings={word.meanings} />
    </article>
  );
}
