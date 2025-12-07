import NotFoundError from "@common/errors/notFoundError";
import * as taskRepo from "./task.repository";

export async function ensureTaskExists(id: string) {
  const task = await taskRepo.getTaskById(id);
  if (!task) throw new NotFoundError("Task not found");
  return task;
}
