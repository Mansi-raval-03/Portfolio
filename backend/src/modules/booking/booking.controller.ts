import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { requireAuth } from "../../middleware/auth.js";
import { publicLimiter } from "../../middleware/rateLimit.js";
import { CreateBookingSchema } from "./booking.schema.js";
import { bookingService } from "./booking.service.js";

export const bookingRouter = Router();

bookingRouter.post("/", publicLimiter, validate(CreateBookingSchema), async (req, res) => {
  const created = await bookingService.create(req.body);
  res.status(201).json({ ok: true, id: created.id });
});

bookingRouter.get("/", requireAuth, async (_req, res) => {
  res.json({ items: await bookingService.list() });
});
