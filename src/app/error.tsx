"use client";

import { btnPrimary } from "@/lib/styles";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="px-4 py-32 text-center">
      <h1 className="font-heading text-3xl font-bold">Something went wrong</h1>
      <button onClick={reset} className={`mt-6 ${btnPrimary}`}>Try again</button>
    </div>
  );
}
