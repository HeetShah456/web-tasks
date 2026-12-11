# Task 3 - Expense Tracker Application

## Project Overview

The Expense Tracker is a web application developed using the MERN stack. It helps users record, manage and track their daily expenses through a simple and user-friendly dashboard.

Users can add, view, update and delete expense records. The dashboard also displays expense summaries to help users understand their spending.

## Technologies Used

- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **API Requests:** Axios
- **Development Tools:** VS Code, npm

## Features

- Interactive expense dashboard.
- Add new expenses.
- View all recorded expenses.
- Edit existing expenses.
- Delete expense records.
- Categorize expenses.
- Store expense records in MongoDB.
- Calculate total expenses.
- Display monthly expense summaries.
- Calculate average expenses.

## Project Structure

```text
task-3/
│
├── backend/
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ExpenseForm.jsx
│   │   │   └── ExpenseList.jsx
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── add-expense.png
│   └── expense-list.png
│
└── README.md
```
## Screenshots

### Expense Tracker Dashboard

![Expense Tracker Dashboard](screenshots/dashboard.png)


## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd web-tasks/task-3
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/expensetracker
```

Start the backend server:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal