import mongoose, { Schema, Document, Types } from "mongoose";

export type Workflow = "TO DO" | "IN PROGRESS" | "DONE";

export interface ITask extends Document {
  title: string;
  description: string;
  workflow: Workflow;
  attachments: string[];
  boardId: Types.ObjectId;
  authorId: Types.ObjectId;
}

const taskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    workflow: {
      type: String,
      enum: ["TO DO", "IN PROGRESS", "DONE"],
      default: "TO DO",
    },

    attachments: {
      type: [String],
      default: [],
    },

    boardId: {
      type: Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },

    authorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Task = mongoose.model<ITask>("Task", taskSchema);