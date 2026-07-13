import { z } from "zod";

export const ChatRequestSchema = z.object({
  sessionId: z.string().optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().min(1).max(4000),
      })
    )
    .min(1)
    .max(40),
});
export type ChatRequestInput = z.infer<typeof ChatRequestSchema>;
