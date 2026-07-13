import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { requireAuth } from "../../middleware/auth.js";
import { publicLimiter } from "../../middleware/rateLimit.js";
import { CreateContactSchema } from "./contact.schema.js";
import { contactService } from "./contact.service.js";

export const contactRouter = Router();

contactRouter.post("/", publicLimiter, validate(CreateContactSchema), async (req, res) => {
  const created = await contactService.create(req.body);
  res.status(201).json({ ok: true, id: created.id });
});

contactRouter.get("/", requireAuth, async (_req, res) => {
  res.json({ items: await contactService.list() });
});

contactRouter.patch("/:id/status", requireAuth, async (req, res) => {
  const updated = await contactService.updateStatus(req.params.id, req.body?.status ?? "read");
  res.json(updated);
});
