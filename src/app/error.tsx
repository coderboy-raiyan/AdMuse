"use client";

import { RotateCw } from "lucide-react";
import { StateScreen } from "@/components/studio/state-screen";
import { Button } from "@/components/ui/button";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <StateScreen title="Couldn't load this page" role="alert">
      <Button variant="action" icon={RotateCw} onClick={() => retry()}>
        Try again
      </Button>
    </StateScreen>
  );
}
