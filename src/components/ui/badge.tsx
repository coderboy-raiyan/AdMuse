import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "./styles";

const tones = {
  pro: "border-mint bg-mint px-4 text-label",
  free: "border-sand bg-sand px-4.5 text-label",
  new: "border-line px-4 text-label",
  tag: "border-line-soft px-3 text-micro",
  soft: "border-mint-soft bg-mint-soft px-4 text-label",
};

export function Badge({
  tone = "tag",
  icon: Icon,
  dot = false,
  children,
}: {
  tone?: keyof typeof tones;
  icon?: LucideIcon;
  dot?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex h-8 items-center gap-2 rounded-full border font-display font-semibold tracking-caps whitespace-nowrap uppercase",
        tones[tone],
      )}
    >
      {dot && <span className="size-3.5 rounded-full bg-teal" aria-hidden="true" />}
      {Icon && <Icon className="size-4" aria-hidden="true" />}
      {children}
    </span>
  );
}
