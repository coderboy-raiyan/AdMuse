import { User } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "./logo";

/** One turn of the conversation. */
export function Message({
  from,
  time,
  children,
}: {
  from: "user" | "assistant";
  time: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span
        className={
          from === "user"
            ? "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-soft"
            : "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-soft"
        }
      >
        {from === "user" ? (
          <User className="size-5" aria-hidden="true" />
        ) : (
          <LogoMark className="w-6" />
        )}
        <span className="sr-only">{from === "user" ? "You" : "AdMuse"}</span>
      </span>
      <div className="min-w-0 flex-1 rounded-card border border-line-soft px-5 pt-2.5 pb-1.5">
        {children}
        <p className="text-right text-micro text-muted">{time}</p>
      </div>
    </div>
  );
}
