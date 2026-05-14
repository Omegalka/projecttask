import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDb } from "./config/db";
import { User } from "./models/User";
import { Board } from "./models/Board";
import { Task } from "./models/Task";
import { Comment } from "./models/Comment";

dotenv.config();

const seedDatabase = async (): Promise<void> => {
  try {
    await connectDb();

    await User.deleteMany({});
    await Board.deleteMany({});
    await Task.deleteMany({});
    await Comment.deleteMany({});

    const usersData = [
      {
        name: "Alex",
        email: "alex@gmail.com",
        password: "alex-12345",
      },
      {
        name: "John",
        email: "john@gmail.com",
        password: "john-12345",
      },
      {
        name: "Robert",
        email: "robert@gmail.com",
        password: "robert-12345",
      },
      {
        name: "Margo",
        email: "margo@gmail.com",
        password: "margo-12345",
      },
    ];

    const usersWithHashedPasswords = await Promise.all(
      usersData.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    const users = await User.create(usersWithHashedPasswords);
    const alex = users[0];

    const frontendBoard = await Board.create({
      name: "Frontend Final Project",
      description: "Tasks for frontend final project",
      authorId: alex._id,
    });

    const backendBoard = await Board.create({
      name: "Backend Final Project",
      description: "Tasks for backend final project",
      authorId: alex._id,
    });

    await Task.create([
      {
        title: "Create React routes",
        description:
          "Prepare routes for sign-in, boards, selected board tasks and task details.",
        workflow: "TO DO",
        attachments: [],
        boardId: frontendBoard._id,
        authorId: alex._id,
      },
      {
        title: "Connect Redux Toolkit",
        description: "Configure store, typed hooks and RTK Query base API.",
        workflow: "IN PROGRESS",
        attachments: [],
        boardId: frontendBoard._id,
        authorId: alex._id,
      },
      {
        title: "Prepare Kanban board",
        description: "Show tasks grouped by TO DO, IN PROGRESS and DONE.",
        workflow: "DONE",
        attachments: [],
        boardId: frontendBoard._id,
        authorId: alex._id,
      },
      {
        title: "Create Mongoose models",
        description: "Prepare User, Board, Task and Comment schemas.",
        workflow: "TO DO",
        attachments: [],
        boardId: backendBoard._id,
        authorId: alex._id,
      },
    ]);

    console.log("Database seeded successfully");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Database seed failed:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();