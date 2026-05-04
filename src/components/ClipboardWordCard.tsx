'use client';

import type { NormalisedWord } from '@/types/dictionary';
import { useClipboard } from '@/hooks/useClipboard';
import { PhoneticDisplay } from '@/components/PhoneticDisplay';

interface ClipboardWordCardProps {
  word: NormalisedWord;
}

export function ClipboardWordCard({ word }: ClipboardWordCardProps) {
  const { removeWord } = useClipboard();

  const firstMeaning = word.meanings[0];
  const firstDef = firstMeaning?.definitions[0];

  return (
    <li className="py-4 border-b border-slate-100 last:border-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-lg font-bold text-slate-900 font-serif">{word.word}</h3>
            {firstMeaning && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 shrink-0">
                {firstMeaning.partOfSpeech}
              </span>
            )}
          </div>
          <PhoneticDisplay phoneticText={word.phoneticText} audioUrl={word.audioUrl} />
          {firstDef && (
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
              {firstDef.definition}
            </p>
          )}
          {firstDef?.example && (
            <p className="mt-1 text-xs text-slate-400 italic line-clamp-2">
              &ldquo;{firstDef.example}&rdquo;
            </p>
          )}
          {word.meanings.length > 1 && (
            <p className="mt-1.5 text-xs text-slate-400">
              +{word.meanings.length - 1} more meaning{word.meanings.length > 2 ? 's' : ''}
            </p>
          )}
        </div>
        <button
          onClick={() => removeWord(word.id)}
          aria-label={`Remove ${word.word} from clipboard`}
          className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
          </svg>
        </button>
      </div>
    </li>
  );
}
