import { notFound } from "next/navigation";
import { Conversation } from "@/components/studio/conversation";
import { StudioShell } from "@/components/studio/studio-shell";
import { requireUserId } from "@/lib/auth";
import { getChat, listChats } from "@/lib/data/chats";
import { getViewer } from "@/lib/data/viewer";

export default async function ChatPage({ params }: PageProps<"/c/[chatId]">) {
  const userId = await requireUserId();
  const { chatId } = await params;
  const [viewer, chats, chat] = await Promise.all([
    getViewer(userId),
    listChats(userId),
    getChat(userId, chatId),
  ]);
  if (!chat) notFound();

  return (
    <StudioShell viewer={viewer} chats={chats} activeChatId={chat.id}>
      <Conversation key={chat.id} chat={chat} />
    </StudioShell>
  );
}
