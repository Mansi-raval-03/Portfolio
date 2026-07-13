import { prisma } from "../../config/prisma.js";
import type { CreateContactInput } from "./contact.schema.js";

export const contactService = {
  create: (data: CreateContactInput) =>
    prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        message: data.message,
        source: data.source ?? "contact-form",
        meta: data.meta ?? {},
      },
    }),
  list: () => prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
  updateStatus: (id: string, status: string) =>
    prisma.contactMessage.update({ where: { id }, data: { status } }),
};
