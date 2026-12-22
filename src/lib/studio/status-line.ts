// What the assistant "says": status text derived from the ads, never written by a model.
import type { Ad, AdStatus } from "./types.ts";

const plural = (count: number) => `${count} ${count === 1 ? "ad" : "ads"}`;

export function statusLine(ads: Pick<Ad, "status">[]): string {
  const count = (status: AdStatus) => ads.filter((ad) => ad.status === status).length;

  // Work in progress matters most: it is what the reader is waiting for.
  const running = count("running");
  if (running > 0) return `Generating ${plural(running)} · about 30 s`;

  const queued = count("queued");
  if (queued > 0) return `${plural(queued)} waiting to start`;

  const done = count("succeeded");
  const failed = count("failed");
  const parts: string[] = [];
  if (done > 0) parts.push(`${plural(done)} ready`);
  // After "1 ad ready" the word "ads" is already said.
  if (failed > 0) parts.push(`${done > 0 ? failed : plural(failed)} failed, not charged`);
  return parts.join(" · ");
}
