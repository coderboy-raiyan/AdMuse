import type { ComponentProps } from "react";
import { cx, interactive } from "./styles";

export function ChoicePill({
  selected = false,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { selected?: boolean }) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cx(
        "h-8 w-18.5 min-w-0 rounded-full border px-2 font-display text-label font-medium enabled:pressed:scale-95",
        interactive,
        selected
          ? "border-mint bg-mint"
          : "border-line-soft enabled:hovered:border-line enabled:hovered:bg-mint-soft",
        className,
      )}
      {...props}
    />
  );
}
