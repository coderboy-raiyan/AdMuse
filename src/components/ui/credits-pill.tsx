import { Zap } from "lucide-react";
import { cx } from "./styles";

export function CreditsPill({ credits }: { credits: number }) {
  const empty = credits <= 0;

  return (
    <span
      className={cx(
        "inline-flex h-9 items-center gap-2.5 rounded-full px-4 font-display text-lead font-semibold tracking-caps whitespace-nowrap uppercase",
        empty ? "bg-sand text-danger" : "bg-mint-soft",
      )}
    >
      <Zap
        className={cx("size-4", empty ? "fill-danger" : "fill-teal-bright text-teal-bright")}
        aria-hidden="true"
      />
      {credits} credits
    </span>
  );
}
