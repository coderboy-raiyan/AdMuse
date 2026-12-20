"use client";

import { Crop, Download, Pencil, Plus, Sparkles, Zap } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { AdPlaceholder, AdTile } from "@/components/ui/ad-tile";
import { Badge } from "@/components/ui/badge";
import { Barcode } from "@/components/ui/barcode";
import { Button, ButtonLink } from "@/components/ui/button";
import { ChoicePill } from "@/components/ui/choice-pill";
import { Frame } from "@/components/ui/frame";
import { ImageTile } from "@/components/ui/image-tile";
import { Message } from "@/components/ui/message";
import { PromptBox } from "@/components/ui/prompt-box";
import { statusLine } from "@/lib/studio/status-line";
import { formats, type Ad, type Chat, type Format } from "@/lib/studio/types";
import { checkPhoto, checkPrompt, photoTypes, promptLimit } from "@/lib/validation";

const ratios: Record<Format, number> = { "1:1": 1, "4:5": 4 / 5, "16:9": 16 / 9 };

/** The chat and preview columns. They share which ad is selected and at what size. */
export function Conversation({ chat }: { chat: Chat }) {
  const [selectedId, setSelectedId] = useState(chat.selectedAdId);
  const [format, setFormat] = useState<Format>("4:5");
  const [resizeIn, setResizeIn] = useState<"chat" | "preview" | null>(null);
  const [prompt, setPrompt] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLOListElement>(null);

  // Open at the latest turn. The next frame, so the list has its final height.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      log.current?.scrollTo({ top: log.current.scrollHeight });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const rounds = chat.messages.flatMap((message) =>
    message.role === "assistant" ? [message.ads] : [],
  );
  const siblings = rounds.find((ads) => ads.some((ad) => ad.id === selectedId)) ?? [];
  const selected = siblings.find((ad) => ad.id === selectedId);
  const done = selected?.status === "succeeded" ? selected : null;

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = checkPrompt(prompt);
    setError(problem);
    setNotice(problem ? null : "Sample data: no ads are created yet.");
  }

  function edit() {
    if (!done) return;
    setEditing(done.label);
    input.current?.focus();
    input.current?.scrollIntoView({ block: "nearest" });
  }

  const actions = (place: "chat" | "preview") => ({
    edit: (
      <Button variant="secondary" size="sm" icon={Pencil} onClick={edit} disabled={!done}>
        Edit
      </Button>
    ),
    resize: (
      <Button
        variant="secondary"
        size="sm"
        icon={Crop}
        disabled={!done}
        aria-expanded={resizeIn === place}
        onClick={() => setResizeIn(resizeIn === place ? null : place)}
      >
        Resize
      </Button>
    ),
    sizes: resizeIn === place && done && (
      <div role="group" aria-label="Size" className="flex justify-center gap-2">
        {formats.map((option) => (
          <ChoicePill key={option} selected={format === option} onClick={() => setFormat(option)}>
            {option}
          </ChoicePill>
        ))}
      </div>
    ),
  });
  const inChat = actions("chat");
  const inPreview = actions("preview");

  return (
    <>
      <Frame aria-label="Conversation" className="flex min-h-0 flex-col gap-4">
        <div className="px-3 pt-2">
          <Badge tone="soft" icon={Zap}>
            AI product ad generator
          </Badge>
        </div>
        <h1 className="sr-only">{chat.title}</h1>

        <ol ref={log} className="flex min-h-0 flex-1 flex-col gap-5 p-1 xl:overflow-y-auto">
          {chat.messages.map((message) => (
            <li key={message.id} className="flex shrink-0 flex-col gap-4">
              <Message from={message.role} time={message.time}>
                {message.role === "user" ? (
                  <>
                    <p className="text-body wrap-break-word">{message.text}</p>
                    {message.photo && (
                      <ImageTile
                        src={message.photo.src}
                        alt="Uploaded product photo"
                        width={64}
                        height={64}
                        className="mt-2 size-16"
                      />
                    )}
                  </>
                ) : (
                  <p className="text-body">{statusLine(message.ads)}</p>
                )}
              </Message>
              {message.role === "assistant" && (
                <AdGrid ads={message.ads} selectedId={selectedId} onSelect={setSelectedId} />
              )}
            </li>
          ))}
        </ol>

        <form id="studio-prompt" onSubmit={submit} noValidate>
          <PromptBox
            ref={input}
            label="Message"
            placeholder={editing ? `Describe your edit to ${editing}…` : "Describe your next edit…"}
            maxLength={promptLimit}
            value={prompt}
            onChange={(event) => {
              setPrompt(event.target.value);
              setError(null);
            }}
            error={error}
            onAttach={() => file.current?.click()}
          />
          <input
            ref={file}
            type="file"
            accept={photoTypes.join(",")}
            className="hidden"
            onChange={(event) => {
              const picked = event.target.files?.[0];
              event.target.value = "";
              if (!picked) return;
              const problem = checkPhoto(picked);
              setError(problem);
              setNotice(problem ? null : `Attached ${picked.name}. Sample data: it isn't uploaded.`);
            }}
          />
        </form>

        <p role="status" className="px-4 text-micro text-muted empty:hidden">
          {notice}
        </p>

        <div className="grid grid-cols-2 gap-2 pb-1 sm:flex sm:flex-wrap sm:justify-center">
          <Button variant="action" size="sm" icon={Sparkles} type="submit" form="studio-prompt">
            Generate
          </Button>
          {inChat.edit}
          {inChat.resize}
          <ButtonLink href="/" variant="secondary" size="sm" icon={Plus}>
            New chat
          </ButtonLink>
        </div>
        {inChat.sizes}
      </Frame>

      <Frame aria-label="Preview" className="flex min-h-0 flex-col gap-4 sm:px-7">
        <div className="flex justify-center xl:min-h-0 xl:flex-1 xl:[container-type:size]">
          <div
            style={{ "--ratio": ratios[format], aspectRatio: ratios[format] } as CSSProperties}
            className="relative w-full self-center overflow-hidden rounded-panel xl:w-[min(100cqw,calc(100cqh*var(--ratio)))]"
          >
            {done ? (
              <Image
                src={done.images[format].src}
                alt={`${chat.title}, ${done.label}, ${format}`}
                fill
                sizes="(min-width: 80rem) 30rem, 100vw"
                loading="eager"
                className="object-cover"
              />
            ) : (
              selected && selected.status !== "succeeded" && <AdPlaceholder status={selected.status} />
            )}
          </div>
        </div>
        <Barcode vertical className="absolute top-12 right-2 hidden h-48 w-3 sm:block" />

        <ul className="flex justify-center gap-3">
          {siblings.map((ad) => (
            <li key={ad.id} className="w-24 sm:w-28">
              <Tile ad={ad} selected={ad.id === selectedId} onSelect={setSelectedId} />
            </li>
          ))}
        </ul>

        {inPreview.sizes}
        <div className="flex flex-wrap justify-center gap-2 pb-1">
          {inPreview.edit}
          {inPreview.resize}
          {done ? (
            <ButtonLink
              href={done.images[format].downloadUrl}
              download={done.images[format].fileName}
              prefetch={false}
              variant="action"
              icon={Download}
            >
              Download
            </ButtonLink>
          ) : (
            <Button variant="action" icon={Download} disabled>
              Download
            </Button>
          )}
        </div>
      </Frame>
    </>
  );
}

function Tile({
  ad,
  selected,
  onSelect,
}: {
  ad: Ad;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <AdTile
      status={ad.status}
      src={ad.status === "succeeded" ? ad.images["1:1"].src : undefined}
      label={ad.label}
      selected={selected}
      onClick={() => onSelect(ad.id)}
    />
  );
}

function AdGrid({
  ads,
  selectedId,
  onSelect,
}: {
  ads: Ad[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:pl-14">
      {ads.map((ad) => (
        <li key={ad.id}>
          <Tile ad={ad} selected={ad.id === selectedId} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}
