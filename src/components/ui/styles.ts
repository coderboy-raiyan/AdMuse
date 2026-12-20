export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Shared by everything a keyboard can reach. */
export const focusRing =
  "outline-ink focused:outline-solid focused:outline-2 focused:outline-offset-2 focused:shadow-glow-teal";

export const disabledStyle = "disabled:cursor-not-allowed disabled:opacity-40";

/** For buttons. Variants add `enabled:` so a disabled button does not react. */
export const interactive = cx("cursor-pointer transition", focusRing, disabledStyle);
