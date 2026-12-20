import { cx } from "./styles";

/** A soft diagonal slash of teal light. Position it with className. */
export function GlowStreak({ className }: { className?: string }) {
  return (
    <span
      className={cx("pointer-events-none absolute h-4 w-40 -rotate-54 glow-streak", className)}
      aria-hidden="true"
    />
  );
}
