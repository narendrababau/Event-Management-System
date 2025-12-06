# Event Management System

Full-stack Event Management Platform built with:

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)

## Features

- Create, view, update, and delete events (CRUD)
- Search events by name or location
- Filter events by category, status, and date range
- Dashboard with event statistics
- Event list and details pages

## Quick Start

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
MONGO_URI=mongodb://localhost:27017/event_management
PORT=5000
```

Run the backend:

```bash
npm run dev   # for development with nodemon
# or
npm start     # plain node
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies API calls to `http://localhost:5000`.

### 3. Database

- Import `database/sampleData.json` into a MongoDB database named `event_management`, collection `events`.
- Schema details are in `database/schema.md`.

## API Documentation

Base URL: `http://localhost:5000/api/events`

| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| GET    | `/api/events`      | Get all events      |
| GET    | `/api/events/:id`  | Get single event    |
| POST   | `/api/events`      | Create new event    |
| PUT    | `/api/events/:id`  | Update an event     |
| DELETE | `/api/events/:id`  | Delete an event     |

### Query Parameters for `GET /api/events`

- `search` – Search by title or location (string)
- `category` – Filter by category (`Conference`, `Workshop`, `Seminar`, `Meetup`, `Concert`)
- `status` – Filter by status (`Upcoming`, `Ongoing`, `Completed`, `Cancelled`)
- `startDate` – Filter events from this date (YYYY-MM-DD)
- `endDate` – Filter events up to this date (YYYY-MM-DD)
