export function EmptyState({ title, description }) {
  return (
    <div className="panel flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500">{description}</p>
    </div>
  );
}
