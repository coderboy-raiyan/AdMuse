import { cx } from "./styles";

/** The mark alone. Size it with className. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 65 32" className={cx("fill-teal-bright", className)} aria-hidden="true">
      <circle cx="9" cy="9" r="9" />
      <path d="M37 0v10c0 13-7 22-19 22V20C18 7 25 0 37 0Z" />
      <path d="M65 0v10c-9 0-8 22-23 22V20C42 7 50 0 65 0Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2 sm:gap-4", className)}>
      <LogoMark className="h-6 w-12 sm:h-8 sm:w-16" />
      <span className="font-display text-wordmark font-bold">AdMuse</span>
    </span>
  );
}
