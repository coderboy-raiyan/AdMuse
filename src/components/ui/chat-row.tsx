import { Ellipsis } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { IconButton } from "./icon-button";
import { cx, focusRing } from "./styles";

/** A saved chat in the sidebar. */
export function ChatRow({
  href,
  thumbnail,
  title,
  time,
  active = false,
}: {
  href: string;
  thumbnail: ImageProps["src"];
  title: string;
  time: string;
  active?: boolean;
}) {
  return (
    <div
      className={cx(
        "flex items-center gap-1 rounded-card pr-1 transition",
        active ? "bg-mint" : "hovered:bg-sand",
      )}
    >
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={cx("flex min-w-0 flex-1 items-center gap-3.5 rounded-card p-2", focusRing)}
      >
        <Image
          src={thumbnail}
          alt=""
          width={66}
          height={66}
          className="size-16.5 shrink-0 rounded-tile object-cover"
        />
        <span className="min-w-0">
          <span className="block truncate text-ui font-medium">{title}</span>
          <span className="mt-1 block text-label text-muted">{time}</span>
        </span>
      </Link>
      {/* Rename and delete are not built yet. */}
      <IconButton icon={Ellipsis} label={`More options for ${title}`} shape="plain" disabled />
    </div>
  );
}
