import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cx, interactive } from "./styles";

const shapes = {
  square: "h-10 w-11 rounded-tile border-line-soft",
  round: "size-13 rounded-full border-line-soft",
  plain: "size-8 rounded-full border-transparent",
};

type Props = Omit<ComponentProps<"button">, "children"> & {
  icon: LucideIcon;
  /** Read by screen readers; the button shows only the icon. */
  label: string;
  shape?: keyof typeof shapes;
};

export function IconButton({
  icon: Icon,
  label,
  shape = "square",
  className,
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(
        "inline-flex shrink-0 items-center justify-center border enabled:hovered:border-line enabled:hovered:bg-mint-soft enabled:pressed:scale-95",
        interactive,
        shapes[shape],
        className,
      )}
      {...props}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
