'use client';

interface CategoryListProps {
  categories: string[];
}

export function CategoryList({ categories }: CategoryListProps) {
  return (
    <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {categories.map((category, i) => (
        <li
          key={`${i}-${category}`}
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition-colors hover:border-amber-300"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
            {i + 1}
          </span>
          <span className="text-slate-700">{category}</span>
        </li>
      ))}
    </ol>
  );
}
