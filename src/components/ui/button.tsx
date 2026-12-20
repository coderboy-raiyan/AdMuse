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

/** "sm" is narrower, for a row of several actions. */
const sizes = { md: "gap-3 px-5", sm: "gap-2 px-3.5" };

// Links are never disabled, so their variants react without `enabled:`.
const linkVariants: Record<keyof typeof variants, string> = {
  primary: "border-black bg-black text-cream hovered:bg-ink hovered:shadow-glow-teal",
  action: "border-yellow bg-yellow text-ink hovered:brightness-105 hovered:shadow-glow-mint",
  secondary: "border-line hovered:bg-sand",
  ghost: "border-mint-soft bg-mint-soft hovered:border-teal hovered:bg-mint",
};

const shape =
  "inline-flex h-10 items-center justify-center rounded-full border font-display text-ui font-semibold tracking-caps whitespace-nowrap uppercase";

/** A link drawn as a button: navigation and downloads stay real anchors. */
export function ButtonLink({
  variant = "primary",
  icon: Icon,
  size = "md",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  icon?: LucideIcon;
  size?: keyof typeof sizes;
}) {
  return (
    <Link
      className={cx(shape, sizes[size], "transition", focusRing, linkVariants[variant], className)}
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
  size?: keyof typeof sizes;
};

export function Button({
  variant = "primary",
  icon: Icon,
  loading = false,
  size = "md",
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
        sizes[size],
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
