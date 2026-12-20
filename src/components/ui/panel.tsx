import type { ReactNode } from "react";
import { cx } from "./styles";

export function Panel({
  title,
  note,
  className,
  children,
}: {
  title: string;
  note?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cx("min-w-0 rounded-panel border border-line px-6.5 pt-2.5 pb-4", className)}>
      <h2 className="font-display text-title font-bold uppercase">
        {title}
        {note && <span className="ml-2 font-sans text-body font-normal">{note}</span>}
      </h2>
      {children}
    </section>
  );
}
