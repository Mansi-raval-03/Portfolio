import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { contactRouter } from "./modules/contact/contact.controller.js";
import { bookingRouter } from "./modules/booking/booking.controller.js";
import { chatRouter } from "./modules/chat/chat.controller.js";
import { authRouter } from "./modules/auth/auth.controller.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((s) => s.trim()),
      credentials: true,
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

  app.get("/api/health", (_req, res) =>
    res.json({ ok: true, env: env.NODE_ENV, ts: new Date().toISOString() })
  );

  app.use("/api/contact", contactRouter);
  app.use("/api/bookings", bookingRouter);
  app.use("/api/chat", chatRouter);
  app.use("/api/auth", authRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
