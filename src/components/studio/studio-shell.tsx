import { MessagesSquare } from "lucide-react";
import type { ReactNode } from "react";
import { Disclosure } from "@/components/ui/disclosure";
import { Frame } from "@/components/ui/frame";
import { SiteHeader } from "@/components/ui/site-header";
import type { ChatSummary, Viewer } from "@/lib/studio/types";
import { ChatList } from "./chat-list";

/**
 * Header, chat sidebar and whatever fills the rest. From xl it is three columns that fit the
 * window and scroll inside; below that it is one column and the sidebar folds away.
 */
export function StudioShell({
  viewer,
  chats,
  activeChatId,
  children,
}: {
  viewer: Viewer;
  chats: ChatSummary[];
  activeChatId?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex max-w-362 flex-col gap-4 p-3 sm:p-6 xl:h-dvh xl:min-h-160">
      <SiteHeader active="studio" credits={viewer.credits} avatar={viewer.avatar.src} />
      {/* The key closes it again after picking a chat. */}
      <Disclosure key={activeChatId ?? "new"} icon={MessagesSquare} label="Chats" className="xl:hidden">
        <Frame className="flex max-h-120 flex-col">
          <ChatList chats={chats} activeId={activeChatId} />
        </Frame>
      </Disclosure>
      <div className="grid min-h-0 flex-1 gap-4 xl:grid-cols-[308fr_575fr_488fr] xl:grid-rows-1">
        <Frame className="hidden min-h-0 flex-col xl:flex">
          <ChatList chats={chats} activeId={activeChatId} />
        </Frame>
        {children}
      </div>
    </main>
  );
}
