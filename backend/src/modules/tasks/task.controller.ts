import type { RequestHandler } from "express";
import * as taskService from "./task.service";
import type { Task } from "@prisma/client";

export const getListTasks: RequestHandler = async (req, res) => {
  const data: Task[] = await taskService.listTasks();
  res.json(data);
};

type idParams = {
  id: string;
};

export const getTaskById: RequestHandler<idParams> = async (req, res) => {
  const data = await taskService.getTask(req.params.id);
  res.json(data);
};

export const addTask: RequestHandler = async (req, res) => {
  const created = await taskService.addTask(req.body);
  res.status(201).json(created);
};

export const editTask: RequestHandler<idParams> = async (req, res) => {
  const updatedTask = await taskService.editTask(req.params.id, req.body);
  res.status(200).json(updatedTask);
};

export const deleteTask: RequestHandler<idParams> = async (req, res) => {
  const deleted = await taskService.removeTask(req.params.id);
  res.status(200).json(deleted);
};
