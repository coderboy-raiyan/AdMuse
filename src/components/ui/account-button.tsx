import { ChevronDown } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import type { ComponentProps } from "react";
import { cx, interactive } from "./styles";

export function AccountButton({
  avatar,
  open = false,
  className,
  ...props
}: ComponentProps<"button"> & { avatar: ImageProps["src"]; open?: boolean }) {
  return (
    <button
      type="button"
      aria-label="Account menu"
      aria-expanded={open}
      className={cx(
        "inline-flex items-center gap-1 rounded-full sm:gap-4 hovered:bg-sand",
        interactive,
        className,
      )}
      {...props}
    >
      <Image
        src={avatar}
        alt=""
        width={54}
        height={54}
        className="size-13.5 rounded-full object-cover"
      />
      <ChevronDown className={cx("size-6 shrink-0 transition", open && "rotate-180")} aria-hidden="true" />
    </button>
  );
}
