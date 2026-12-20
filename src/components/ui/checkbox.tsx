import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx, focusRing } from "./styles";

export function Checkbox({
  children,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { children: ReactNode; "data-state"?: string }) {
  return (
    <label
      className={cx(
        "inline-flex cursor-pointer items-center gap-4 text-label has-disabled:cursor-not-allowed has-disabled:opacity-40",
        className,
      )}
    >
      <span className="relative inline-flex size-6 shrink-0">
        <input
          type="checkbox"
          className={cx(
            "peer size-6 cursor-[inherit] appearance-none rounded-check border border-line checked:border-teal checked:bg-teal hovered:border-ink",
            focusRing,
          )}
          {...props}
        />
        <Check
          className="pointer-events-none absolute inset-1 size-4 stroke-3 text-cream opacity-0 peer-checked:opacity-100"
          aria-hidden="true"
        />
      </span>
      {children}
    </label>
  );
}
