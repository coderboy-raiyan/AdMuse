import assert from "node:assert/strict";
import { test } from "node:test";
import { statusLine } from "./studio/status-line.ts";
import type { AdStatus } from "./studio/types.ts";

const ads = (...statuses: AdStatus[]) => statuses.map((status) => ({ status }));

test("says what each set of ads is doing", () => {
  assert.equal(statusLine(ads("succeeded", "succeeded", "succeeded")), "Here are 3 ads.");
  assert.equal(statusLine(ads("succeeded", "running", "running")), "Generating 2 ads · about 30 s");
  assert.equal(statusLine(ads("queued", "queued", "queued")), "3 ads waiting to start");
  assert.equal(
    statusLine(ads("succeeded", "failed")),
    "Here is 1 ad. 1 ad failed · you weren't charged.",
  );
  assert.equal(statusLine(ads("failed", "failed")), "2 ads failed · you weren't charged.");
});
