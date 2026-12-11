# Task 2 - Task Manager Application

## Project Overview

The Task Manager is a full-stack web application developed using the MERN stack. It helps users manage their daily tasks by allowing them to add, view, update and delete tasks.

## Technologies Used

- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **API Integration:** Axios
- **Development Tool:** VS Code

## Features

1. Add new tasks with a title and description.
2. View all available tasks.
3. Edit existing tasks.
4. Delete tasks.
5. Mark tasks as Pending or Completed.
6. Display total, pending and completed task counts.
7. Store task information in MongoDB.

## Project Structure

```text
task-2/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   └── crud-functionality.png
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd task-2/backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd task-2/frontend
npm install
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## CRUD Operations

- **Create:** Add a new task by entering its title and description.
- **Read:** Retrieve and display all tasks from MongoDB.
- **Update:** Modify task details or change its status.
- **Delete:** Remove an existing task from the database.

## Screenshots

### 1. Application Dashboard

![Task Manager Dashboard](screenshots/dashboard.png)

### 2. CRUD Operations

![Task Manager CRUD Operations](screenshots/crud-functionality.png)

## Learning Outcomes

- Understanding React components and state management.
- Creating REST APIs using Express.js.
- Connecting a Node.js application with MongoDB.
- Implementing CRUD operations.
- Integrating frontend and backend using Axios.
- Testing full-stack application functionality.

## Conclusion

This project demonstrates the development of a basic full-stack Task Manager application using the MERN stack. It provides practical experience in frontend development, backend API creation, database connectivity and CRUD operations.