"use client";

import { Gem, Sparkles, Sun, Trees, Zap } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ActionCard } from "@/components/ui/action-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChoicePill } from "@/components/ui/choice-pill";
import { Frame } from "@/components/ui/frame";
import { PromptBox } from "@/components/ui/prompt-box";
import { UploadZone } from "@/components/ui/upload-zone";
import { checkPhoto, checkPrompt, promptLimit } from "@/lib/validation";

const starters = [
  {
    icon: Gem,
    title: "Luxury",
    description: "Soft light, flowers, elegant.",
    prompt: "A luxury campaign with soft light and fresh flowers.",
  },
  {
    icon: Sun,
    title: "Clean",
    description: "Bright, simple, minimal.",
    prompt: "A bright, minimal ad on a plain, soft-coloured background.",
  },
  {
    icon: Trees,
    title: "Outdoor",
    description: "Natural light and texture.",
    prompt: "An outdoor scene with natural morning light and stone textures.",
  },
];

/** The empty state: a photo, a description, how many ads. */
export function NewChat() {
  const [photo, setPhoto] = useState<{ url: string; name: string } | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [promptError, setPromptError] = useState<string | null>(null);
  const [variations, setVariations] = useState(3);
  const [notice, setNotice] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  // The preview URL holds the file in memory until it is revoked.
  useEffect(() => {
    if (photo) return () => URL.revokeObjectURL(photo.url);
  }, [photo]);

  function pick(file: File) {
    const problem = checkPhoto(file);
    setPhotoError(problem);
    setNotice(null);
    if (!problem) setPhoto({ url: URL.createObjectURL(file), name: file.name });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const missingPhoto = photo ? null : "Add a product photo first.";
    const problem = checkPrompt(prompt);
    setPhotoError(missingPhoto);
    setPromptError(problem);
    setNotice(missingPhoto || problem ? null : "Sample data: no ads are created yet.");
  }

  return (
    <Frame aria-label="New chat" className="flex min-h-0 flex-col xl:col-span-2 xl:overflow-y-auto">
      <form onSubmit={submit} noValidate className="m-auto flex w-full max-w-xl flex-col gap-4 py-3">
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge tone="soft" icon={Zap}>
            AI product ad generator
          </Badge>
          <h1 className="font-display text-h2 font-bold uppercase">Make an ad from one photo</h1>
        </div>

        <UploadZone
          photo={photo}
          error={photoError}
          onPick={pick}
          onRemove={() => setPhoto(null)}
        />

        <PromptBox
          ref={input}
          label="Describe your ad"
          placeholder="Describe your ad…"
          maxLength={promptLimit}
          value={prompt}
          onChange={(event) => {
            setPrompt(event.target.value);
            setPromptError(null);
            setNotice(null);
          }}
          error={promptError}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Variations" className="flex items-center gap-2">
            <span className="mr-1 text-label font-medium">Variations</span>
            {[2, 3, 4].map((count) => (
              <ChoicePill
                key={count}
                selected={variations === count}
                onClick={() => setVariations(count)}
              >
                {count}
              </ChoicePill>
            ))}
          </div>
          <Button variant="action" icon={Sparkles} type="submit">
            Generate
          </Button>
        </div>

        <p role="status" className="text-center text-label text-muted empty:hidden">
          {notice}
        </p>

        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {starters.map((starter) => (
            <ActionCard
              key={starter.title}
              icon={starter.icon}
              title={starter.title}
              description={starter.description}
              onClick={() => {
                setPrompt(starter.prompt);
                setPromptError(null);
                input.current?.focus();
              }}
              className="sm:flex-col sm:items-start"
            />
          ))}
        </div>
      </form>
    </Frame>
  );
}
