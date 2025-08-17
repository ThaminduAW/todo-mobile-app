import { Schema, model, InferSchemaType } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    done: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export type TaskDoc = InferSchemaType<typeof taskSchema>;
export const TaskModel = model<TaskDoc>("Task", taskSchema);
