import { cx } from "./styles";

// "bar,gap" widths. Decoration only: it encodes nothing.
const pattern =
  "31 11 22 12 31 11 13 21 22 11 31 12 11 22 31 11 12 21 33 11 12 12 31 21 11 12 22 11 31 12";

let length = 0;
const bars = pattern.split(" ").map(([width, gap]) => {
  const bar = { start: length, width: Number(width) };
  length += Number(width) + Number(gap);
  return bar;
});

export function Barcode({
  vertical = false,
  className,
}: {
  vertical?: boolean;
  /** Set the size here. */
  className?: string;
}) {
  return (
    <svg
      viewBox={vertical ? `0 0 10 ${length}` : `0 0 ${length} 10`}
      preserveAspectRatio="none"
      className={cx("fill-ink opacity-30", className)}
      aria-hidden="true"
    >
      {bars.map(({ start, width }) =>
        vertical ? (
          <rect key={start} y={start} width="10" height={width} />
        ) : (
          <rect key={start} x={start} width={width} height="10" />
        ),
      )}
    </svg>
  );
}
