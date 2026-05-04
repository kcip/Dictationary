import type { ApiMeaning } from '@/types/dictionary';
import { Badge } from '@/components/ui/Badge';
import { DefinitionItem } from '@/components/DefinitionItem';

interface MeaningsListProps {
  meanings: ApiMeaning[];
}

export function MeaningsList({ meanings }: MeaningsListProps) {
  return (
    <div className="space-y-5 mt-4">
      {meanings.map((meaning, i) => (
        <div key={`${meaning.partOfSpeech}-${i}`}>
          <div className="flex items-center gap-3 mb-2">
            <Badge>{meaning.partOfSpeech}</Badge>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
          <ul className="divide-y divide-slate-50">
            {meaning.definitions.map((def, j) => (
              <DefinitionItem
                key={j}
                index={j}
                definition={def.definition}
                example={def.example}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
