import { z } from "zod";

export const CreateContactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(2000),
  source: z.string().max(40).optional(),
  meta: z
    .object({
      projectType: z.string().max(80).optional(),
      budget: z.string().max(80).optional(),
      timeline: z.string().max(80).optional(),
    })
    .optional(),
});

export type CreateContactInput = z.infer<typeof CreateContactSchema>;
