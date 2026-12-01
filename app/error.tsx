"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="site-container py-24 md:py-32">
      <h1 className="max-w-3xl font-display text-[2.75rem] leading-tight text-ink md:text-display">This page didn’t load properly.</h1>
      <p className="mt-6 max-w-xl text-ink-2">It’s probably temporary. Try again, or head back to the homepage.</p>
      <div className="mt-8 flex gap-3">
        <button type="button" onClick={reset} className="rounded-full bg-ink px-5 py-2.5 text-[0.9375rem] font-medium text-paper hover:bg-accent">Try again</button>
        <Link href="/" className="rounded-full border border-line-strong px-5 py-2.5 text-[0.9375rem] font-medium text-ink hover:border-ink">Home</Link>
      </div>
    </div>
  );
}
