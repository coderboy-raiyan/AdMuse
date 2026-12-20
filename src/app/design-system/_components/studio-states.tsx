"use client";

import { PromptBox } from "@/components/ui/prompt-box";
import { UploadZone } from "@/components/ui/upload-zone";

const nothing = () => {};

/** The studio's inputs need handlers, so their specimens live on the client. */
export function InputStates() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {["default", "focus"].map((state) => (
        <PromptBox
          key={state}
          label={`Prompt, ${state}`}
          placeholder="Describe your next edit…"
          onAttach={nothing}
          data-state={state}
        />
      ))}
      <PromptBox label="Prompt, error" placeholder="Describe your ad…" error="Describe the ad first." />
      <UploadZone photo={null} onPick={nothing} onRemove={nothing} />
      <UploadZone photo={null} error="Use a JPG, PNG or WebP." onPick={nothing} onRemove={nothing} />
      <UploadZone
        photo={{ url: "/samples/product-perfume.jpg", name: "perfume.jpg" }}
        onPick={nothing}
        onRemove={nothing}
      />
    </div>
  );
}
