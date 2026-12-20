import { LoaderCircle, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cx, focusRing, interactive } from "./styles";

const variants = {
  primary:
    "border-black bg-black text-cream enabled:hovered:bg-ink enabled:hovered:shadow-glow-teal",
  action:
    "border-yellow bg-yellow text-ink enabled:hovered:brightness-105 enabled:hovered:shadow-glow-mint",
  secondary: "border-line enabled:hovered:bg-sand",
  ghost: "border-mint-soft bg-mint-soft enabled:hovered:border-teal enabled:hovered:bg-mint",
};

// Links are never disabled, so their variants react without `enabled:`.
const linkVariants: Record<keyof typeof variants, string> = {
  primary: "border-black bg-black text-cream hovered:bg-ink hovered:shadow-glow-teal",
  action: "border-yellow bg-yellow text-ink hovered:brightness-105 hovered:shadow-glow-mint",
  secondary: "border-line hovered:bg-sand",
  ghost: "border-mint-soft bg-mint-soft hovered:border-teal hovered:bg-mint",
};

const shape =
  "inline-flex h-10 items-center justify-center gap-3 rounded-full border px-5 font-display text-ui font-semibold tracking-caps whitespace-nowrap uppercase";

/** A link drawn as a button: navigation and downloads stay real anchors. */
export function ButtonLink({
  variant = "primary",
  icon: Icon,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants; icon?: LucideIcon }) {
  return (
    <Link
      className={cx(shape, "transition", focusRing, linkVariants[variant], className)}
      {...props}
    >
      {Icon && <Icon className="size-5" aria-hidden="true" />}
      {children}
    </Link>
  );
}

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
        shape,
        "enabled:pressed:scale-95 disabled:aria-busy:cursor-wait disabled:aria-busy:opacity-100",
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
