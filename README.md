# TaskFlow / Tasks Manager

TaskFlow is a fullstack Tasks Manager application created as a final project for the frontend/backend course.

The project is based on the course requirements from Lesson 53 and follows the final project diagram structure. It includes user authentication, boards, tasks, Kanban-style workflow statuses, protected routes, API communication, error handling, and a MongoDB database connected through Mongoose.

---

## Project Description

TaskFlow is a task management system where users can create boards and manage tasks inside each board.

Each task belongs to a selected board and can be moved between workflow statuses:

- TO DO
- IN PROGRESS
- DONE

The application demonstrates frontend skills with React, TypeScript, Redux Toolkit, RTK Query, routing, forms, UI components and error handling.  
The backend is implemented with Express, TypeScript, MongoDB and Mongoose.

---

## Main Features

### Authentication

- Sign up
- Sign in
- Sign out
- JWT-based authentication
- Protected frontend routes
- Password hashing with bcryptjs

### Boards

- Get all boards
- Create board
- Edit board by id
- Delete board by id
- View tasks of a selected board

### Tasks

- Get all tasks by board id
- Get one task by id
- Create task
- Edit task
- Delete task
- Move task by workflow status

### Error Handling

The project handles the main required error states:

- 401 Unauthorized
- 404 Not Found
- Empty data
- Server errors
- Fetch error / server unavailable

---

## Technologies

### Frontend

- React
- TypeScript
- Vite
- React Router
- Redux Toolkit
- RTK Query
- React Redux
- Ant Design
- CSS

### Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

### Database / Dev Environment

- MongoDB
- Docker
- Docker Compose

Frontend Routes
/sign-in
/sign-up
/boards
/boards/create
/boards/:boardId/edit
/boards/:boardId/tasks
/boards/:boardId/tasks/create
/boards/:boardId/tasks/:taskId
/boards/:boardId/tasks/:taskId/edit
/*

Pages

The project includes pages:

Sign In
Sign Up
Boards
Create Board
Edit Board
Tasks on selected board
Create Task
Edit Task
View selected task
Not Found page

API Routes

Base API URL:
http://localhost:3000/api/v1

API documentation is available at:
http://localhost:3000/api-docs/


Auth API
POST /api/v1/auth/sign-in
POST /api/v1/auth/sign-up
POST /api/v1/auth/sign-out
Sign In body example
{
  "email": "alex@gmail.com",
  "password": "alex-12345"
}
Sign Up body example
{
  "name": "Alex",
  "email": "alex@gmail.com",
  "password": "alex-12345"
}
Boards API
GET    /api/v1/boards
GET    /api/v1/boards/:boardId
POST   /api/v1/boards
PUT    /api/v1/boards/:boardId
DELETE /api/v1/boards/:boardId
Create Board body example
{
  "name": "Frontend Final Project",
  "description": "Tasks for frontend final project"
}
Update Board body example
{
  "name": "Updated board name",
  "description": "Updated board description"
}
Tasks API
GET    /api/v1/boards/:boardId/tasks
GET    /api/v1/tasks
GET    /api/v1/tasks/:taskId
POST   /api/v1/tasks
PUT    /api/v1/tasks/:taskId
PUT    /api/v1/tasks/:taskId/workflow
DELETE /api/v1/tasks/:taskId
Create Task body example
{
  "title": "Create React routes",
  "description": "Prepare routes for the project",
  "workflow": "TO DO",
  "boardId": "board_id_here"
}
Update Task body example
{
  "title": "Updated task title",
  "description": "Updated task description",
  "workflow": "IN PROGRESS"
}
Move Task by Workflow body example
{
  "workflow": "DONE"
}
Database Models
User
id
name
email
password
Board
id
name
description
authorId
Task
id
title
description
workflow
attachments
boardId
authorId
Comment
id
message
taskId
authorId
Test Users

After running the seed script, the following users are available:

Name: Alex
Email: alex@gmail.com
Password: alex-12345
Name: John
Email: john@gmail.com
Password: john-12345
Name: Robert
Email: robert@gmail.com
Password: robert-12345
Name: Margo
Email: margo@gmail.com
Password: margo-12345
Installation

Clone the repository:

git clone <repository-url>
cd tasks-manager

Install frontend dependencies:

cd client
npm install

Install backend dependencies:

cd ../server
npm install
Environment Variables

Create a .env file inside the server folder:

server/.env

Example:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/tasks-manager
JWT_SECRET=tasks-manager-secret-key
Running MongoDB with Docker Compose

Before starting the backend server, run MongoDB:

docker compose up -d

MongoDB will be available at:

mongodb://127.0.0.1:27017/tasks-manager

To check running containers:

docker ps

To stop MongoDB:

docker compose down

To stop MongoDB and remove database data:

docker compose down -v

Do not use docker compose down -v unless you intentionally want to delete all local database data.

Seeding the Database

The project includes a seed script that creates test users, boards and tasks.

Run MongoDB first:

docker compose up -d

Then run the seed script:

cd server
npm run seed

The seed script creates:

test users
sample boards
sample tasks

Important: the seed script clears existing users, boards, tasks and comments before creating new demo data.

Running the Project

Open three terminal tabs.

Terminal 1 — MongoDB

From the root project folder:

docker compose up -d
Terminal 2 — Backend Server
cd server
npm run dev

Server runs on:

http://localhost:3000

API docs:

http://localhost:3000/api-docs/
Terminal 3 — Frontend Client
cd client
npm run dev

Frontend runs on:

http://localhost:5173
Build
Frontend build
cd client
npm run build

Preview frontend build:

npm run preview

Usually preview runs on:

http://localhost:4173
Backend build
cd server
npm run build

Run compiled backend:

npm run start
Usage Flow
Start MongoDB with Docker Compose.
Start the backend server.
Start the frontend client.
Open http://localhost:5173.
Sign in using one of the test users.
Open boards.
Create, edit or delete boards.
Open tasks inside a selected board.
Create, edit, view, delete or move tasks between workflow statuses.
Authentication Flow

The backend returns a JWT token after successful sign-in or sign-up.

The frontend stores the token in localStorage and sends it with requests using the Authorization header:

Authorization: Bearer <token>

Protected API routes require a valid JWT token.

If the token is missing or invalid, the backend returns:

{
  "message": "Unauthorized"
}
Error Handling

The project handles the following states:

401 Unauthorized

Protected frontend routes redirect unauthorized users to the sign-in page.
Protected backend routes return an unauthorized response if the JWT token is missing or invalid.

404 Not Found

The app displays an error state if a board, task or route does not exist.

Empty Data

If a user has no boards or a board has no tasks, the frontend displays an empty state with an action button.

Fetch Error

If the backend server is not running, the frontend shows a fetch error state.

500 Server Error

Backend controllers return server error responses in unexpected error cases. The frontend displays a general error state.

Redux Toolkit Usage

The frontend uses Redux Toolkit for global state management.

Main Redux files:

client/src/app/store.ts
client/src/app/hooks.ts
client/src/features/auth/model/authSlice.ts
client/src/services/api/baseApi.ts

RTK Query is used for API requests:

client/src/features/auth/api/authApi.ts
client/src/features/boards/api/boardsApi.ts
client/src/features/tasks/api/tasksApi.ts
UI Library

The project uses Ant Design for UI components:

Layout
Buttons
Forms
Inputs
Cards
Modals
Empty states
Loading states
Result/error states
Tags

