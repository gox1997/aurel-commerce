import "server-only";

import { envSchema } from "./env-schema.mjs";

const result = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  SITE_URL: process.env.SITE_URL,
});

if (!result.success) {
  const errors = result.error.issues
    .map((issue) => `- ${issue.path.join(".") || "environment"}: ${issue.message}`)
    .join("\n");

  throw new Error(`Invalid environment configuration:\n${errors}`);
}

export const env = {
  nodeEnv: result.data.NODE_ENV,
  siteUrl: new URL(result.data.SITE_URL ?? "http://localhost:3000"),
};
