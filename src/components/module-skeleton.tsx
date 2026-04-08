export default function ModuleSkeleton({
  title = "Loading module...",
}: {
  title?: string;
}) {
  return (
    <main className="mesh-bg min-h-[70vh] px-4 py-8 md:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-5">
        <div className="glass-card rounded-3xl p-6">
          <div className="skeleton-shimmer h-4 w-36" />
          <div className="mt-3 skeleton-shimmer h-8 w-72" />
          <p className="mt-3 text-sm text-muted-foreground">{title}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="skeleton-shimmer h-28 rounded-xl" />
          <div className="skeleton-shimmer h-28 rounded-xl md:col-span-2" />
        </div>
        <div className="skeleton-shimmer h-80 rounded-2xl" />
      </div>
    </main>
  );
}

