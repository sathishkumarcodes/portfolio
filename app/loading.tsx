export default function Loading() {
  return (
    <div className="site-container py-24" role="status" aria-live="polite">
      <div className="h-3 w-24 animate-pulse bg-line" />
      <div className="mt-6 h-14 w-3/4 animate-pulse bg-line" />
      <div className="mt-4 h-14 w-1/2 animate-pulse bg-line" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
