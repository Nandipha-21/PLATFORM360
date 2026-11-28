// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-graphite">
        <span className="block h-1.5 w-1.5 animate-pulse rounded-full bg-electric" />
        Loading
      </div>
    </div>
  );
}