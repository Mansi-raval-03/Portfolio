import "dotenv/config";
import { z } from "zod";

const Schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(4000),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16, "JWT_SECRET must be at least 16 chars"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  LOVABLE_API_KEY: z.string().optional().default(""),
  AI_MODEL: z.string().default("google/gemini-3-flash-preview"),
});

export const env = Schema.parse(process.env);
export type Env = typeof env;
