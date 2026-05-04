interface EmptyStateProps {
  message: string;
  isError?: boolean;
}

export function EmptyState({ message, isError = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <span className="text-4xl mb-4">{isError ? '⚠️' : '🔍'}</span>
      <p className={`text-base ${isError ? 'text-red-500' : 'text-slate-500'}`}>{message}</p>
    </div>
  );
}
