import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cx, interactive } from "./styles";

export function ActionCard({
  icon: Icon,
  title,
  description,
  className,
  type = "button",
  ...props
}: Omit<ComponentProps<"button">, "children" | "title"> & {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <button
      type={type}
      className={cx(
        "flex min-h-27 w-full items-center gap-3 rounded-card border border-line px-2.5 py-3 text-left enabled:hovered:bg-mint-soft enabled:hovered:shadow-glow-mint enabled:pressed:scale-98",
        interactive,
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-tile bg-mint">
        <Icon className="size-8" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-ui font-bold">{title}</span>
        <span className="mt-1 block text-micro text-muted">{description}</span>
      </span>
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line-soft">
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </button>
  );
}
