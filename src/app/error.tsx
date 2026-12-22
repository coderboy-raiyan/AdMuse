"use client";

import { StateScreen } from "@/components/studio/state-screen";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <StateScreen title="Couldn't load this page" role="alert">
      <Button variant="action" icon={RotateCw} onClick={() => retry()}>
        Try again
      </Button>
    </StateScreen>
  );
}
