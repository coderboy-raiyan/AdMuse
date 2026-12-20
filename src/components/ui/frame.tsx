import type { ComponentProps } from "react";
import { CornerBrackets } from "./corner-brackets";
import { cx } from "./styles";

/** A studio column: a thin rounded border with a bracket in each corner. */
export function Frame({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cx("relative min-w-0 rounded-panel border border-line-soft p-4", className)}
      {...props}
    >
      <span className="pointer-events-none absolute inset-2.5" aria-hidden="true">
        <CornerBrackets className="h-full" />
      </span>
      {children}
    </section>
  );
}
