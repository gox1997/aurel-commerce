import { z } from "zod";

const httpUrl = z
  .string()
  .url()
  .refine((value) => {
    const { protocol } = new URL(value);

    return protocol === "http:" || protocol === "https:";
  }, "must use the http or https protocol");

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
