# Task 4 – E-commerce Shopping Application

## Project Overview

This project is a simple E-commerce Shopping Application developed using the MERN stack. It provides a product listing interface where users can browse products and add them to their shopping cart.

The project also includes a backend built with Node.js and Express.js, with MongoDB used for product data storage.

## Technologies Used

- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **API Testing:** Postman
- **Other Tools:** Axios, React Router

## Features

### Frontend
- Responsive product listing page.
- Product cards displaying images, names, descriptions, and prices.
- Add to Cart functionality.
- Shopping cart item count.
- Simple and user-friendly interface.

### Backend
- Express.js server setup.
- MongoDB database connectivity.
- Product management APIs.
- Create, read, update, and delete product operations.

## Project Structure

```text
task-4/
│
├── backend/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── screenshots/
│   └── dashboard.png
│
└── README.md
```

## Product API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Add a new product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

### 2. Start the Backend

```bash
cd task-4/backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopease
```

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd task-4/frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Screenshots

### E-commerce Application Dashboard

![E-commerce Dashboard](screenshots/dashboard.png)

## Learning Outcomes

- Understanding React components and props.
- Managing state using React Hooks.
- Building REST APIs using Express.js.
- Connecting MongoDB with Mongoose.
- Performing CRUD operations.
- Testing APIs using Postman.

## Conclusion

This project demonstrates the basic implementation of an E-commerce Shopping Application using the MERN stack. It combines frontend development, backend API creation, and database integration.
