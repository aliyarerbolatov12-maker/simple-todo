import { Router } from "express";
import asyncHandler from "@common/utils/asyncHandler";
import {
  getListTasks,
  getTaskById,
  addTask,
  editTask,
  deleteTask,
} from "./task.controller";
import { validateBody } from "@common/middleware/validateBody";
import { validateTaskId } from "@common/middleware/validateTaskId";
import { createTaskSchema, updateTaskSchema } from "@schemas/task.schemas";

const router = Router();

router.get("/", asyncHandler(getListTasks));
router.get("/:id", validateTaskId, asyncHandler(getTaskById));
router.post("/", validateBody(createTaskSchema), asyncHandler(addTask));
router.patch(
  "/:id",
  validateTaskId,
  validateBody(updateTaskSchema),
  asyncHandler(editTask)
);
router.delete("/:id", validateTaskId, asyncHandler(deleteTask));

export default router;
