import type { Viewer } from "@/lib/studio/types";
import { sampleUserId } from "./sample/chats";

export async function getViewer(userId: string): Promise<Viewer> {
  return {
    // Sample number: Pro allows 200 generations a month.
    credits: userId === sampleUserId ? 188 : 0,
    avatar: { src: "/samples/avatar.png", width: 64, height: 64 },
  };
}
