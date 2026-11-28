import Link from "next/link";
import { copy } from "@/content/copy";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 lg:px-8 py-24">
      <div className="max-w-xl w-full text-center space-y-6">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          Error 404
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-foreground">
          {copy.errors.notFoundTitle}
        </h1>
        <p className="text-base text-muted max-w-md mx-auto leading-relaxed">
          {copy.errors.notFoundBody}
        </p>
        <div className="pt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white bg-foreground hover:bg-neutral-800 transition-colors duration-200 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {copy.errors.backHomeBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
