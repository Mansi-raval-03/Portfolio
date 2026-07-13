import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().trim().email().max(200),
  password: z.string().min(8).max(200),
});
export type LoginInput = z.infer<typeof LoginSchema>;
