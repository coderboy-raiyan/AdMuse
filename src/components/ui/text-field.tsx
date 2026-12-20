import type { LucideIcon } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cx } from "./styles";

export type TextFieldProps = ComponentProps<"input"> & {
  /** Read by screen readers; the placeholder is what people see. */
  label: string;
  icon?: LucideIcon;
  error?: string;
  trailing?: ReactNode;
  "data-state"?: string;
};

export function TextField({
  label,
  icon: Icon,
  error,
  trailing,
  className,
  disabled,
  "data-state": state,
  ...props
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cx("w-full", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div
        data-state={state}
        className={cx(
          "flex h-10 items-center gap-4 rounded-field border px-4 outline-ink transition focused-within:shadow-glow-teal focused-within:outline-2 focused-within:outline-solid",
          error ? "border-danger" : "border-line-soft",
          !error && !disabled && "hovered:border-line",
          disabled && "cursor-not-allowed opacity-40",
        )}
      >
        {Icon && <Icon className="size-5 shrink-0" aria-hidden="true" />}
        <input
          id={id}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 bg-transparent text-label outline-none placeholder:text-muted disabled:cursor-not-allowed"
          {...props}
        />
        {trailing}
      </div>
      {error && (
        <p id={errorId} className="mt-1 px-4 text-micro text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
