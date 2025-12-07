import NotFoundError from "@common/errors/notFoundError";
import * as taskRepo from "./task.repository";
import type { Task } from "@prisma/client";
import type { CreateTaskDto, UpdateTaskDto } from "@schemas/task.schemas";
import { ensureTaskExists } from "./task.helpers";

export async function listTasks(): Promise<Task[]> {
  const tasks = await taskRepo.getAllTasks();
  if (tasks.length === 0) throw new NotFoundError("No tasks found");
  return tasks;
}

export async function getTask(id: string): Promise<Task> {
  return ensureTaskExists(id);
}

export async function addTask(data: CreateTaskDto): Promise<Task> {
  return taskRepo.createTask(data);
}

export async function editTask(id: string, data: UpdateTaskDto): Promise<Task> {
  await ensureTaskExists(id);
  return taskRepo.updateTask(id, data);
}

export async function removeTask(id: string): Promise<Task> {
  await ensureTaskExists(id);
  return taskRepo.deleteTask(id);
}
