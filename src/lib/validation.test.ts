import assert from "node:assert/strict";
import { test } from "node:test";
import { checkPhoto, checkPrompt, photoLimit, promptLimit } from "./validation.ts";

test("prompt: required, at most 500 characters", () => {
  assert.ok(checkPrompt("   "));
  assert.equal(checkPrompt("a".repeat(promptLimit)), null);
  assert.ok(checkPrompt("a".repeat(promptLimit + 1)));
});

test("photo: JPG, PNG or WebP up to 10 MB", () => {
  assert.equal(checkPhoto({ type: "image/webp", size: photoLimit }), null);
  assert.ok(checkPhoto({ type: "image/gif", size: 1 }));
  assert.ok(checkPhoto({ type: "image/png", size: photoLimit + 1 }));
});
