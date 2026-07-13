import { Router } from "express";
import { publicLimiter } from "../../middleware/rateLimit.js";
import { validate } from "../../middleware/validate.js";
import { ChatRequestSchema } from "./chat.schema.js";
import { chatService } from "./chat.service.js";

export const chatRouter = Router();

chatRouter.post("/", publicLimiter, validate(ChatRequestSchema), async (req, res) => {
  res.json(await chatService.chat(req.body));
});
