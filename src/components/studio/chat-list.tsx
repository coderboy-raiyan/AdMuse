import { Plus } from "lucide-react";
import { Barcode } from "@/components/ui/barcode";
import { ButtonLink } from "@/components/ui/button";
import { ChatRow } from "@/components/ui/chat-row";
import { Divider } from "@/components/ui/divider";
import type { ChatSummary } from "@/lib/studio/types";

export function ChatList({ chats, activeId }: { chats: ChatSummary[]; activeId?: string }) {
  return (
    <nav aria-label="Chats" className="flex min-h-0 flex-1 flex-col gap-3 pt-6 pb-2">
      <ButtonLink href="/" variant="ghost" icon={Plus} className="shrink-0 border-teal">
        New chat
      </ButtonLink>
      <h2 className="mt-3 font-display text-ui font-medium tracking-wide text-muted uppercase">
        Recent
      </h2>
      <Divider />
      {chats.length === 0 ? (
        <p className="text-label text-muted">No chats yet.</p>
      ) : (
        <ul className="flex min-h-0 flex-1 -mx-0.5 flex-col gap-2 overflow-y-auto p-0.5 scrollbar-quiet">
          {chats.map((chat) => (
            <li key={chat.id} className="border-b border-line-soft pb-2">
              <ChatRow
                href={`/c/${chat.id}`}
                thumbnail={chat.thumbnail.src}
                title={chat.title}
                time={chat.time}
                active={chat.id === activeId}
              />
            </li>
          ))}
        </ul>
      )}
      <Barcode className="mx-6 mt-auto h-4 w-32 shrink-0" />
    </nav>
  );
}
