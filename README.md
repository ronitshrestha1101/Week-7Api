# Collaborative To-Do List API

A production-ready REST API for managing tasks in a To-Do List application.

## Prerequisites

- Node.js (v16+)
- MongoDB (Local instance or MongoDB Atlas cloud URI)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables. Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_db
   ```

## Database Connection Setup

### Local MongoDB Instance

1. Ensure MongoDB Community Server is installed on your machine.
2. Start the MongoDB service.
   - On Windows: Run `services.msc` and start the **MongoDB Server** service, or start it via Command Prompt/PowerShell as administrator:
     ```cmd
     net start MongoDB
     ```
3. Use the default URI `mongodb://127.0.0.1:27017/todo_db` in the `.env` file.

### Cloud MongoDB Instance (MongoDB Atlas)

1. Create a database cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Retrieve the connection string for your cluster.
3. Update your `.env` file with the Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/todo_db?retryWrites=true&w=majority
   ```

## Running the Server

Start the application using:
```bash
npm start
```

The server will run on `http://localhost:5000`.

## Testing the API

You can test the endpoints using the `api.http` file included in the root directory of the project. If you are using VS Code, install the **REST Client** extension to execute the requests directly from the editor.

### Endpoints Summary

- **Create Task:** `POST /api/tasks` (requires title)
- **Get All Tasks:** `GET /api/tasks` (supports `?completed=true` or `?completed=false` query filters)
- **Get Individual Task:** `GET /api/tasks/:id`
- **Update Task (Partial):** `PATCH /api/tasks/:id`
- **Update Task (Full):** `PUT /api/tasks/:id`
- **Delete Task:** `DELETE /api/tasks/:id`
