// The shapes the studio draws. Components depend on these, never on where the data comes from.
// Everything here is plain data, so it can cross from server to client components.

export const formats = ["1:1", "4:5", "16:9"] as const;
export type Format = (typeof formats)[number];

export type Picture = { src: string; width: number; height: number };

/** One ad at one size: what to show and what to download. */
export type Rendition = Picture & { downloadUrl: string; fileName: string };

export type Ad = { id: string; label: string } & (
  | { status: "queued" | "running" | "failed" }
  | { status: "succeeded"; images: Record<Format, Rendition> }
);

export type AdStatus = Ad["status"];

export type Message = { id: string; time: string } & (
  | { role: "user"; text: string; photo?: Picture }
  | { role: "assistant"; ads: Ad[] }
);

export type ChatSummary = { id: string; title: string; time: string; thumbnail: Picture };

export type Chat = ChatSummary & { messages: Message[]; selectedAdId: string };

export type Viewer = { credits: number; avatar: Picture };
