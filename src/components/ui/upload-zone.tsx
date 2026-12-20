"use client";

import { Upload, X } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import { IconButton } from "./icon-button";
import { cx } from "./styles";

/** Pick or drop one product photo. The parent decides what is accepted. */
export function UploadZone({
  photo,
  error,
  onPick,
  onRemove,
}: {
  photo: { url: string; name: string } | null;
  error?: string | null;
  onPick: (file: File) => void;
  onRemove: () => void;
}) {
  const id = useId();
  const [over, setOver] = useState(false);

  return (
    <div className="w-full">
      {photo ? (
        <div className="flex items-center gap-4 rounded-card border border-line-soft p-3">
          <Image
            src={photo.url}
            alt="Your product"
            width={96}
            height={96}
            unoptimized
            className="size-24 shrink-0 rounded-tile object-cover"
          />
          <span className="min-w-0 flex-1 truncate text-label">{photo.name}</span>
          <IconButton icon={X} label="Remove photo" onClick={onRemove} />
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            const file = event.dataTransfer.files[0];
            if (file) onPick(file);
          }}
          className={cx(
            "flex min-h-44 cursor-pointer flex-col items-center justify-center gap-2 rounded-card border border-dashed p-5 text-center transition outline-ink focus-within:outline-2 focus-within:outline-solid hovered:border-ink hovered:bg-mint-soft",
            over ? "border-ink bg-mint-soft" : error ? "border-danger" : "border-line",
          )}
        >
          <Upload className="size-8" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-display text-lead font-semibold uppercase">
            Drop your product photo
          </span>
          <span className="text-label text-muted">or click to choose · JPG, PNG or WebP, up to 10 MB</span>
          <input
            id={id}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onPick(file);
              event.target.value = "";
            }}
          />
        </label>
      )}
      {error && (
        <p role="alert" className="mt-1 px-4 text-micro text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
