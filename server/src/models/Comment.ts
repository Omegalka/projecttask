import mongoose, { Schema, Document, Types } from "mongoose";

export interface IComment extends Document {
  message: string;
  taskId: Types.ObjectId;
  authorId: Types.ObjectId;
}

const commentSchema = new Schema<IComment>(
  {
    message: {
      type: String,
      required: true,
      trim: true,
    },

    taskId: {
      type: Schema.Types.ObjectId,
      ref: "Task",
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

export const Comment = mongoose.model<IComment>("Comment", commentSchema);