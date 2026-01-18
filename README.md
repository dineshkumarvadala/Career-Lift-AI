# CareerLift AI

A MERN stack application for career development.

## Project Structure

- **frontend/**: React application (Vite)
- **backend/**: Express.js API (Node.js)

## Prerequisites

- Node.js installed
- MongoDB installed and running (or a remote MongoDB URI in `backend/.env`)

## How to Run

You need to run the backend and frontend in separate terminals.

### 1. Start the Backend Server

Open a terminal and run:

```bash
cd backend
npm install  # Install dependencies (only needed once)
npm start
```

The server will start on [http://localhost:5000](http://localhost:5000).

### 2. Start the Frontend Application

Open a **new** terminal and run:

```bash
cd frontend
npm install  # Install dependencies (only needed once)
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173).

## Environment Variables

### Backend (`backend/.env`)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT authentication
- `PORT`: Server port (default: 5000)

### Frontend
- No specific environment variables required for basic setup.
