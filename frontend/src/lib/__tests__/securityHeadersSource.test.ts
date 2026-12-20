import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const nextConfigSource = readFileSync(resolve(process.cwd(), "next.config.mjs"), "utf8");

test("site-wide security headers restrict framing to the same origin", () => {
  assert.doesNotMatch(
    nextConfigSource,
    /{ key: 'X-Frame-Options', value: 'DENY' }/
  );
  assert.match(
    nextConfigSource,
    /{ key: 'Content-Security-Policy', value: "frame-ancestors 'self'" }/
  );
});
