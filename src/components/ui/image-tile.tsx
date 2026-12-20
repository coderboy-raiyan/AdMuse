import Image, { type ImageProps } from "next/image";
import { cx } from "./styles";

export function ImageTile({ className, alt, ...props }: ImageProps) {
  return <Image alt={alt} className={cx("rounded-tile object-cover", className)} {...props} />;
}
