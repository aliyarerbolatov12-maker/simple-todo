import { RequestHandler } from "express";
import { taskIdSchema } from "@schemas/task.schemas";
import InvalidIdError from "@common/errors/InvalidIdError";

export const validateTaskId: RequestHandler = (req, res, next) => {
  const { id } = req.params;
  const parsed = taskIdSchema.safeParse({ id });

  if (!parsed.success) return next(new InvalidIdError());

  req.params.id = parsed.data.id;
  next();
};
