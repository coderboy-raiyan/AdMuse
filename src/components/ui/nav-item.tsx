import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cx, focusRing } from "./styles";

/** A side or menu navigation row. */
export function NavItem({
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
        "flex h-8 w-full items-center gap-4 rounded-full border px-4.5 text-label font-medium transition",
        focusRing,
        active ? "border-yellow bg-yellow" : "border-line hovered:bg-sand",
        className,
      )}
      {...props}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      {children}
    </Link>
  );
}
