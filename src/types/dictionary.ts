export interface ApiPhonetic {
  text?: string;
  audio?: string;
  sourceUrl?: string;
}

export interface ApiDefinition {
  definition: string;
  example?: string;
  synonyms: string[];
  antonyms: string[];
}

export interface ApiMeaning {
  partOfSpeech: string;
  definitions: ApiDefinition[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryEntry {
  word: string;
  phonetic?: string;
  phonetics: ApiPhonetic[];
  meanings: ApiMeaning[];
  sourceUrls: string[];
}

export type DictionaryApiResponse = DictionaryEntry[];

export interface DictionaryApiError {
  title: string;
  message: string;
  resolution: string;
}

export interface NormalisedWord {
  id: string;
  word: string;
  phoneticText: string | null;
  audioUrl: string | null;
  meanings: ApiMeaning[];
  sourceUrls: string[];
}

export interface ClipboardState {
  savedWords: NormalisedWord[];
  isOpen: boolean;
  addWord: (word: NormalisedWord) => void;
  removeWord: (id: string) => void;
  clearAll: () => void;
  togglePanel: () => void;
  closePanel: () => void;
  hasWord: (id: string) => boolean;
}
