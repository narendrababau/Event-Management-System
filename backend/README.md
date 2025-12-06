# Backend - Event Management System

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- dotenv, cors

## Setup

```bash
cd backend
npm install
```

Create `.env`:

```env
MONGO_URI=mongodb://localhost:27017/event_management
PORT=5000
```

Run:

```bash
npm run dev   # development
npm start     # production
```

## API Endpoints

Base URL: `http://localhost:5000/api/events`

- `GET /api/events` – Get all events (supports search & filters)
- `GET /api/events/:id` – Get a single event by ID
- `POST /api/events` – Create a new event
- `PUT /api/events/:id` – Update an existing event
- `DELETE /api/events/:id` – Delete an event
