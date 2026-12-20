import { cx } from "./styles";

export function Divider({ vertical = false, className }: { vertical?: boolean; className?: string }) {
  return (
    <hr
      aria-orientation={vertical ? "vertical" : undefined}
      className={cx(
        "border-line-soft",
        vertical ? "h-auto self-stretch border-l" : "w-full border-t",
        className,
      )}
    />
  );
}
