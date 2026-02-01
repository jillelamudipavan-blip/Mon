# Task Management System

A full-stack web application for managing tasks with user authentication.

## Features

- User registration and login
- JWT-based authentication
- Create, read, update, and delete tasks
- User-specific task management
- Responsive UI

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React with hooks
- React Router for routing
- Axios for API calls
- Vite for build tool

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Backend Setup
1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the `backend` directory with the following content:
   ```
   MONGO_URI=mongodb://localhost:27017/taskmanagement
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```
   Replace `your_jwt_secret_key_here` with a secure secret key.

4. Start MongoDB (if running locally).

5. Start the backend server:
   ```
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (or similar port).

### Running the Application
1. Ensure both backend and frontend servers are running.
2. Open your browser and go to the frontend URL (e.g., `http://localhost:5173`).
3. Register a new account or login with existing credentials.
4. Start managing your tasks!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks (Protected routes)
- `GET /api/tasks` - Get all tasks for the authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Database Schema

### User
- `username`: String (required, unique)
- `email`: String (required, unique)
- `password`: String (required, hashed)
- `timestamps`: createdAt, updatedAt

### Task
- `title`: String (required)
- `description`: String
- `status`: String (enum: 'pending', 'in-progress', 'completed')
- `priority`: String (enum: 'low', 'medium', 'high')
- `dueDate`: Date
- `user`: ObjectId (reference to User)
- `timestamps`: createdAt, updatedAt

## Folder Structure

```
task-management-system/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── TaskForm.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```