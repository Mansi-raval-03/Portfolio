import { z } from "zod";

export const CreateBookingSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  tier: z.enum(["starter", "mini-mvp", "hourly"]),
  preferredAt: z.string().datetime().optional(),
  notes: z.string().max(1000).optional(),
});
export type CreateBookingInput = z.infer<typeof CreateBookingSchema>;
