// The studio's reads. A database version keeps these signatures (plan 02).
// Every function takes userId; not yours and not found look the same: null.
import type { Chat, ChatSummary } from "@/lib/studio/types";
import { sampleChats, sampleUserId } from "./sample/chats";

export async function listChats(userId: string): Promise<ChatSummary[]> {
  if (userId !== sampleUserId) return [];
  return sampleChats.map(({ id, title, time, thumbnail }) => ({ id, title, time, thumbnail }));
}

export async function getChat(userId: string, chatId: string): Promise<Chat | null> {
  if (userId !== sampleUserId) return null;
  return sampleChats.find((chat) => chat.id === chatId) ?? null;
}
