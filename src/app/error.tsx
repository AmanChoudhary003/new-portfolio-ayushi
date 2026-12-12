'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Route error:', error);
  }, [error]);

  return (
    <div className="box-border flex min-h-[70svh] flex-col items-center justify-center px-6 py-16 text-center">
      <h2 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-2xl font-semibold text-[#313944] md:text-3xl">
        Something went wrong
      </h2>
      <p className="mt-3 max-w-md font-[family-name:var(--font-outfit),sans-serif] text-sm text-[#5F6070] md:text-base">
        An unexpected error occurred while loading this page.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-full border-0 bg-[#313944] px-6 py-2.5 font-[family-name:var(--font-outfit),sans-serif] text-sm font-medium text-white"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full bg-[#b487ef] px-6 py-2.5 font-[family-name:var(--font-outfit),sans-serif] text-sm font-medium text-white no-underline"
        >
          Home Page
        </Link>
      </div>
    </div>
  );
}
