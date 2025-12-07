import { z } from "zod";

export const createTaskSchema = z.object({
  descriptions: z.string().min(1, "description is required"),
  completed: z.boolean().optional().default(false),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
export const updateTaskSchema = createTaskSchema.partial();
export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;

export const taskIdSchema = z.object({
  id: z.uuid(),
});
