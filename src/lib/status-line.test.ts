import assert from "node:assert/strict";
import { test } from "node:test";
import { statusLine } from "./studio/status-line.ts";
import type { AdStatus } from "./studio/types.ts";

const ads = (...statuses: AdStatus[]) => statuses.map((status) => ({ status }));

test("says what each set of ads is doing", () => {
  assert.equal(statusLine(ads("succeeded", "succeeded", "succeeded")), "3 ads ready");
  assert.equal(statusLine(ads("succeeded", "running", "running")), "Generating 2 ads · about 30 s");
  assert.equal(statusLine(ads("queued", "queued", "queued")), "3 ads waiting to start");
  assert.equal(statusLine(ads("succeeded", "failed")), "1 ad ready · 1 failed, not charged");
  assert.equal(statusLine(ads("failed", "failed")), "2 ads failed, not charged");
});
