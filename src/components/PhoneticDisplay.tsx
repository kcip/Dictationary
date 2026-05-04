'use client';

import { useRef } from 'react';

interface PhoneticDisplayProps {
  phoneticText: string | null;
  audioUrl: string | null;
}

export function PhoneticDisplay({ phoneticText, audioUrl }: PhoneticDisplayProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function playAudio() {
    if (!audioUrl) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    audioRef.current = new Audio(audioUrl);
    audioRef.current.play().catch(() => {});
  }

  if (!phoneticText && !audioUrl) return null;

  return (
    <div className="flex items-center gap-2 mt-1">
      {phoneticText && (
        <span className="text-slate-500 text-base font-mono">{phoneticText}</span>
      )}
      {audioUrl && (
        <button
          onClick={playAudio}
          aria-label="Play pronunciation"
          className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-3.5 h-3.5"
          >
            <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" />
          </svg>
        </button>
      )}
    </div>
  );
}
