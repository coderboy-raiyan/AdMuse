import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Board } from "./_components/board";
import { States } from "./_components/states";

export const metadata: Metadata = { title: "Design system · AdMuse" };

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto max-w-362 overflow-x-clip px-3 py-4.5 sm:px-5.5">
      <Board />
      <States />
    </main>
  );
}
