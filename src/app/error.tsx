"use client";

import { useEffect } from "react";
import Link from "next/link";
import { copy } from "@/content/copy";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected client error to monitoring console
    console.error("[APPLICATION_ERROR]", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 lg:px-8 py-24">
      <div className="max-w-xl w-full text-center space-y-6">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          System Notice
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-foreground">
          {copy.errors.genericTitle}
        </h1>
        <p className="text-base text-muted max-w-md mx-auto leading-relaxed">
          {copy.errors.genericBody}
        </p>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white bg-foreground hover:bg-neutral-800 transition-colors duration-200 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {copy.errors.retryBtn}
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground bg-transparent border border-foreground hover:bg-foreground hover:text-white transition-all duration-200 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {copy.errors.backHomeBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
