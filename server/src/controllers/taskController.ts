import { Request, Response } from "express";
import { TaskModel } from "../models/Task";

export async function getTasks(req: Request, res: Response) {
  const tasks = await TaskModel.find().sort({ createdAt: -1 });
  res.json(tasks);
}

export async function createTask(req: Request, res: Response) {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }
  const task = await TaskModel.create({ title: title.trim() });
  res.status(201).json(task);
}

export async function updateTask(req: Request, res: Response) {
  const { id } = req.params;
  const { title, done } = req.body;
  const updated = await TaskModel.findByIdAndUpdate(
    id,
    { ...(title !== undefined && { title }), ...(done !== undefined && { done }) },
    { new: true }
  );
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
}

export async function deleteTask(req: Request, res: Response) {
  const { id } = req.params;
  const deleted = await TaskModel.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
}
