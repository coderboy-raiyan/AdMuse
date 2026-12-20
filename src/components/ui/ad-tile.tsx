import { Clock, LoaderCircle, TriangleAlert } from "lucide-react";
import Image from "next/image";
import type { ComponentProps } from "react";
import { cx, interactive } from "./styles";

const states = {
  queued: { icon: Clock, text: "Waiting", className: "bg-sand" },
  running: { icon: LoaderCircle, text: "Generating", className: "bg-mint-soft" },
  failed: { icon: TriangleAlert, text: "Failed", className: "border border-danger text-danger" },
};

export type AdTileStatus = keyof typeof states | "succeeded";

/** What stands in for an ad that has no picture yet. Fills its parent. */
export function AdPlaceholder({ status }: { status: keyof typeof states }) {
  const { icon: Icon, text, className } = states[status];

  return (
    <span
      className={cx(
        "relative flex size-full flex-col items-center justify-center gap-2 rounded-[inherit] font-display text-label font-semibold tracking-caps uppercase",
        className,
      )}
    >
      {status === "running" && (
        <span className="absolute inset-0 rounded-[inherit] bg-mint motion-safe:animate-pulse" />
      )}
      <Icon
        className={cx("relative size-6", status === "running" && "motion-safe:animate-spin")}
        aria-hidden="true"
      />
      <span className="relative">{text}</span>
    </span>
  );
}

/** A square variation you can pick. */
export function AdTile({
  status,
  src,
  label,
  selected = false,
  sizes = "200px",
  className,
  ...props
}: Omit<ComponentProps<"button">, "children"> & {
  status: AdTileStatus;
  /** Needed when status is "succeeded". */
  src?: string;
  /** "Ad 1". */
  label: string;
  selected?: boolean;
  sizes?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={status === "succeeded" ? label : `${label}: ${states[status].text}`}
      className={cx(
        "relative aspect-square w-full min-w-0 rounded-tile",
        interactive,
        selected && "ring-2 ring-teal-bright ring-offset-2 ring-offset-cream",
        className,
      )}
      {...props}
    >
      {status === "succeeded" && src ? (
        <Image src={src} alt="" fill sizes={sizes} className="rounded-tile object-cover" />
      ) : (
        <AdPlaceholder status={status === "succeeded" ? "failed" : status} />
      )}
    </button>
  );
}
