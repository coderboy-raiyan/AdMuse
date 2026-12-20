import type { ReactNode } from "react";
import { Frame } from "@/components/ui/frame";
import { Logo } from "@/components/ui/logo";

/** A whole-page message: loading, error, not found. */
export function StateScreen({
  title,
  role,
  children,
}: {
  title: string;
  role?: "status" | "alert";
  children?: ReactNode;
}) {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <Frame className="w-full max-w-md">
        <div role={role} className="flex flex-col items-center gap-4 py-8 text-center">
          <Logo />
          <h1 className="font-display text-title font-bold uppercase">{title}</h1>
          {children}
        </div>
      </Frame>
    </main>
  );
}
