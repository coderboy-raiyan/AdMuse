import { Suspense } from "react";
import { NewChat } from "@/components/studio/new-chat";
import { StateScreen } from "@/components/studio/state-screen";
import { StudioShell } from "@/components/studio/studio-shell";
import { requireUserId } from "@/lib/auth";
import { listChats } from "@/lib/data/chats";
import { getViewer } from "@/lib/data/viewer";

export default function Home() {
  return (
    <Suspense fallback={<StateScreen title="Loading the studio" role="status" />}>
      <Studio />
    </Suspense>
  );
}

async function Studio() {
  const userId = await requireUserId();
  const [viewer, chats] = await Promise.all([getViewer(userId), listChats(userId)]);

  return (
    <StudioShell viewer={viewer} chats={chats}>
      <NewChat />
    </StudioShell>
  );
}
