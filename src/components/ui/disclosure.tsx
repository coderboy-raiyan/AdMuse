import { ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cx, focusRing } from "./styles";

/** A pill that folds its content away. A plain <details>, so it needs no script. */
export function Disclosure({
  icon: Icon,
  label,
  className,
  children,
}: {
  icon: LucideIcon;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <details className={cx("group", className)}>
      <summary
        className={cx(
          "flex h-10 cursor-pointer list-none items-center gap-3 rounded-full border border-line px-5 font-display text-ui font-semibold tracking-caps uppercase hovered:bg-sand",
          focusRing,
        )}
      >
        <Icon className="size-5" aria-hidden="true" />
        <span className="flex-1">{label}</span>
        <ChevronDown className="size-5 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}
