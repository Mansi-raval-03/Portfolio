import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { authLimiter } from "../../middleware/rateLimit.js";
import { requireAuth } from "../../middleware/auth.js";
import { LoginSchema } from "./auth.schema.js";
import { authService } from "./auth.service.js";

export const authRouter = Router();

authRouter.post("/login", authLimiter, validate(LoginSchema), async (req, res) => {
  res.json(await authService.login(req.body));
});

authRouter.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});
