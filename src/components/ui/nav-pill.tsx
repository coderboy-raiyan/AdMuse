import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cx, focusRing } from "./styles";

/** A top navigation link. */
export function NavPill({
  icon: Icon,
  active = false,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { icon: LucideIcon; active?: boolean; "data-state"?: string }) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cx(
        "inline-flex h-11.5 items-center justify-center gap-4 rounded-full px-5 font-display text-nav font-semibold tracking-caps uppercase transition sm:px-8",
        focusRing,
        active ? "bg-black text-cream" : "hovered:bg-sand",
        className,
      )}
      {...props}
    >
      <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
      {children}
    </Link>
  );
}
