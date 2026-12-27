"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PaginationProps = {
  label: string;
  // Both start at 1.
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  className?: string;
};

const BUTTON =
  "flex h-11 min-w-11 items-center justify-center gap-2 border border-border transition-colors";
const ENABLED = "cursor-pointer hover:border-primary hover:text-accent-text";
const DISABLED = "cursor-not-allowed text-muted-foreground opacity-50";

export function Pagination({ label, page, pageCount, onChange, className }: PaginationProps) {
  const isFirst = page === 1;
  const isLast = page === pageCount;

  // aria-disabled instead of disabled: a disabled button would drop the keyboard focus when
  // the last page is reached.
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex flex-wrap items-center justify-center gap-1 font-mono text-sm sm:gap-2",
        className,
      )}
    >
      <button
        type="button"
        aria-disabled={isFirst}
        onClick={() => !isFirst && onChange(page - 1)}
        className={cn(BUTTON, "px-3 sm:px-4", isFirst ? DISABLED : ENABLED)}
      >
        <ArrowLeft aria-hidden className="hidden size-4 sm:block" />
        Previous
      </button>

      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`Page ${n}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => n !== page && onChange(n)}
          className={cn(
            BUTTON,
            n === page ? "border-primary bg-primary text-primary-foreground" : ENABLED,
          )}
        >
          {n}
        </button>
      ))}

      <button
        type="button"
        aria-disabled={isLast}
        onClick={() => !isLast && onChange(page + 1)}
        className={cn(BUTTON, "px-3 sm:px-4", isLast ? DISABLED : ENABLED)}
      >
        Next
        <ArrowRight aria-hidden className="hidden size-4 sm:block" />
      </button>

      <span role="status" className="sr-only">
        {`Page ${page} of ${pageCount}`}
      </span>
    </nav>
  );
}
