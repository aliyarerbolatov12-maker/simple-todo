import prisma from "@common/config/prisma";
import type { Task } from "@prisma/client";
import type { CreateTaskDto, UpdateTaskDto } from "@schemas/task.schemas";

export async function getAllTasks(): Promise<Task[]> {
  return prisma.task.findMany();
}

export async function getTaskById(id: string): Promise<Task | null> {
  return prisma.task.findUnique({ where: { id } });
}

export async function createTask(data: CreateTaskDto): Promise<Task> {
  return prisma.task.create({ data });
}

export async function updateTask(
  id: string,
  data: UpdateTaskDto
): Promise<Task> {
  return prisma.task.update({ where: { id }, data });
}

export async function deleteTask(id: string): Promise<Task> {
  return prisma.task.delete({ where: { id } });
}
