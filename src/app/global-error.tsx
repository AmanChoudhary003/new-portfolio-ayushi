'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="m-0 bg-white font-sans text-[#313944]">
        <div className="box-border flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
          <h2 className="m-0 text-2xl font-semibold text-[#313944]">
            Something went wrong
          </h2>
          <p className="mt-3 max-w-md text-sm text-[#5F6070]">
            A critical error occurred. Please reload or try again.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 cursor-pointer rounded-full border-0 bg-[#b487ef] px-6 py-2.5 text-sm font-medium text-white"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
