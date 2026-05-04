interface DefinitionItemProps {
  definition: string;
  example?: string;
  index: number;
}

export function DefinitionItem({ definition, example, index }: DefinitionItemProps) {
  return (
    <li className="py-2 first:pt-0">
      <p className="text-slate-800 text-sm leading-relaxed">
        <span className="text-slate-400 font-medium mr-2 select-none">{index + 1}.</span>
        {definition}
      </p>
      {example && (
        <p className="mt-1 ml-5 text-sm text-slate-500 italic">
          &ldquo;{example}&rdquo;
        </p>
      )}
    </li>
  );
}
