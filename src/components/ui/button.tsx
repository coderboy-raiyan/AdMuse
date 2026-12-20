import { LoaderCircle, type LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cx, interactive } from "./styles";

const variants = {
  primary:
    "border-black bg-black text-cream enabled:hovered:bg-ink enabled:hovered:shadow-glow-teal",
  action:
    "border-yellow bg-yellow text-ink enabled:hovered:brightness-105 enabled:hovered:shadow-glow-mint",
  secondary: "border-line enabled:hovered:bg-sand",
  ghost: "border-mint-soft bg-mint-soft enabled:hovered:border-teal enabled:hovered:bg-mint",
};

export type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  icon?: LucideIcon;
  loading?: boolean;
};

export function Button({
  variant = "primary",
  icon: Icon,
  loading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        "inline-flex h-10 items-center justify-center gap-3 rounded-full border px-5 font-display text-ui font-semibold tracking-caps whitespace-nowrap uppercase enabled:pressed:scale-95 disabled:aria-busy:cursor-wait disabled:aria-busy:opacity-100",
        interactive,
        variants[variant],
        className,
      )}
      {...props}
    >
      {loading ? (
        <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
      ) : (
        Icon && <Icon className="size-5" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
