# Event Management System 

A simple full-stack project to **Create, View, Update, and Delete events**.

---

## 🚀 Tech Used

**Frontend:** React (Vite)
**Backend:** Node.js + Express
**Database:** MongoDB (Mongoose)

---

## 📦 Project Setup

### 1. Install Backend

```
cd backend
npm install
node server.js
```

Backend runs at: **[http://localhost:5000](http://localhost:5000)**

### 2. Install Frontend

```
cd frontend
npm install
npm run dev
```

Frontend runs at: **[http://localhost:5173](http://localhost:5173)**

---

## 🧩 Features

* Add new events
* View all events
* Edit event
* Delete event
* Search & filter events
* Dashboard with basic stats

---

## 📡 API Routes

```
GET    /api/events        → Get all events
GET    /api/events/:id    → Get single event
POST   /api/events        → Create event
PUT    /api/events/:id    → Update event
DELETE /api/events/:id    → Delete event
```

---

## 🗄 Environment File (.env)

```
MONGO_URI=mongodb://localhost:27017/event_management
PORT=5000
```

---

## ✔ How to Run

1️⃣ Start MongoDB

2️⃣ Start Backend: `node server.js`

3️⃣ Start Frontend: `npm run dev`

---

This is a **simple, lightweight README** suitable for submission or quick reference.
