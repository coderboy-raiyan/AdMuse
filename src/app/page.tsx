import { Logo } from "@/components/ui/logo";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6">
      <Logo />
      <p className="text-body text-muted">AI product ad studio. Coming soon.</p>
    </main>
  );
}
