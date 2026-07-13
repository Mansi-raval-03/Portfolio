import { prisma } from "../../config/prisma.js";
import type { CreateBookingInput } from "./booking.schema.js";

export const bookingService = {
  create: (data: CreateBookingInput) =>
    prisma.booking.create({
      data: {
        name: data.name,
        email: data.email,
        tier: data.tier,
        preferredAt: data.preferredAt ? new Date(data.preferredAt) : null,
        notes: data.notes ?? null,
      },
    }),
  list: () => prisma.booking.findMany({ orderBy: { createdAt: "desc" } }),
};
