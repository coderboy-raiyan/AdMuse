import { Plus } from "lucide-react";
import { StateScreen } from "@/components/studio/state-screen";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <StateScreen title="Chat not found">
      <ButtonLink href="/" variant="action" icon={Plus}>
        New chat
      </ButtonLink>
    </StateScreen>
  );
}
