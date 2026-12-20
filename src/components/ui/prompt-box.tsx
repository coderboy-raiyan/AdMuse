import { Plus, Send } from "lucide-react";
import type { ComponentProps } from "react";
import { IconButton } from "./icon-button";
import { cx } from "./styles";

type Props = Omit<ComponentProps<"input">, "type" | "className"> & {
  /** Read by screen readers; the placeholder is what people see. */
  label: string;
  error?: string | null;
  /** Shows the "+" button. */
  onAttach?: () => void;
  "data-state"?: string;
};

/** The chat's text box. Put it in a form: Enter and the arrow submit it. */
export function PromptBox({ label, error, onAttach, "data-state": state, ...props }: Props) {
  return (
    <div>
      <div
        data-state={state}
        className={cx(
          "flex h-13 items-center gap-2 rounded-full border px-2 outline-ink focused-within:shadow-glow-teal focused-within:outline-2 focused-within:outline-solid",
          error ? "border-danger" : "border-line",
        )}
      >
        {onAttach && (
          <IconButton icon={Plus} label="Attach a product photo" shape="plain" onClick={onAttach} />
        )}
        <input
          type="text"
          aria-label={label}
          aria-invalid={error ? true : undefined}
          className={cx(
            "min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-muted",
            !onAttach && "pl-4",
          )}
          {...props}
        />
        <IconButton icon={Send} label="Send" shape="plain" type="submit" />
      </div>
      {error && (
        <p role="alert" className="mt-1 px-4 text-micro text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
