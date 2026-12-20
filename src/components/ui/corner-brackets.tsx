import type { ReactNode } from "react";
import { cx } from "./styles";

const corners = [
  "top-0 left-0 rounded-tl-tile border-t-2 border-l-2",
  "top-0 right-0 rounded-tr-tile border-t-2 border-r-2",
  "bottom-0 left-0 rounded-bl-tile border-b-2 border-l-2",
  "right-0 bottom-0 rounded-br-tile border-r-2 border-b-2",
];

export function CornerBrackets({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx("relative", className)}>
      {corners.map((corner) => (
        <span
          key={corner}
          className={cx("pointer-events-none absolute size-6.5 border-ink", corner)}
          aria-hidden="true"
        />
      ))}
      {children}
    </div>
  );
}
