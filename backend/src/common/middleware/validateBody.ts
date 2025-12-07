import type { RequestHandler } from "express";
import ValidationError from "@common/errors/ValidationError";

export function validateBody<T>(schema: any): RequestHandler {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      return next(new ValidationError("Invalid request body"));
    }

    req.body = parsed.data as T;
    next();
  };
}
