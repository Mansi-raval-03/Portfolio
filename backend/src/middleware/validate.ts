import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";

export const validate =
  <T>(schema: ZodSchema<T>, source: "body" | "query" | "params" = "body") =>
  (req: Request, _res: Response, next: NextFunction) => {
    const parsed = schema.parse(req[source]);
    (req as any)[source] = parsed;
    next();
  };
