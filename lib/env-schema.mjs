import { z } from "zod";

const httpUrl = z
  .string()
  .url()
  .refine((value) => {
    try {
      const { protocol } = new URL(value);

      return protocol === "http:" || protocol === "https:";
    } catch {
      return false;
    }
  }, "must be a valid HTTP or HTTPS URL");

export const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    SITE_URL: httpUrl.optional(),
  })
  .superRefine((env, context) => {
    if (env.NODE_ENV === "production" && !env.SITE_URL) {
      context.addIssue({
        code: "custom",
        path: ["SITE_URL"],
        message: "SITE_URL is required when NODE_ENV is production.",
      });
    }
  });
