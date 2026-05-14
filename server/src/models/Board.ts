import mongoose, { Schema, Document, Types } from "mongoose";

export interface IBoard extends Document {
  name: string;
  description: string;
  authorId: Types.ObjectId;
}

const boardSchema = new Schema<IBoard>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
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

export const Board = mongoose.model<IBoard>("Board", boardSchema);