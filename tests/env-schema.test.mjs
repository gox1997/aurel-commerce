import assert from "node:assert/strict";
import test from "node:test";

import { envSchema } from "../lib/env-schema.mjs";

test("defaults NODE_ENV to development", () => {
  const result = envSchema.parse({});

  assert.equal(result.NODE_ENV, "development");
  assert.equal(result.SITE_URL, undefined);
});

test("accepts a local HTTP URL during development", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "development",
    SITE_URL: "http://localhost:3000",
  });

  assert.equal(result.success, true);
});

test("accepts an HTTPS site URL in production", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "production",
    SITE_URL: "https://aurel.example",
  });

  assert.equal(result.success, true);
});

test("requires SITE_URL in production", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "production",
  });

  assert.equal(result.success, false);

  if (!result.success) {
    assert.ok(
      result.error.issues.some(
        (issue) => issue.path[0] === "SITE_URL" && issue.message.includes("required"),
      ),
    );
  }
});

test("rejects malformed site URLs", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "development",
    SITE_URL: "not-a-url",
  });

  assert.equal(result.success, false);
});

test("rejects non-HTTP protocols", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "development",
    SITE_URL: "ftp://aurel.example",
  });

  assert.equal(result.success, false);
});

test("rejects unsupported NODE_ENV values", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "staging",
    SITE_URL: "https://aurel.example",
  });

  assert.equal(result.success, false);
});
