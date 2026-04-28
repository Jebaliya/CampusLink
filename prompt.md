You are an expert full-stack developer.

Build a production-ready "University Club Management Platform" using the MERN stack.

---

## 🧱 Tech Stack

- Frontend: React (Vite) + Tailwind CSS + shadcn/ui
- Backend: Node.js + Express.js
- Database: MongoDB (Local)
- ODM: Mongoose
- Authentication: JWT (jsonwebtoken)
- Password Hashing: bcryptjs

---

## 🎯 Project Overview

This platform manages university clubs, events, memberships, and communication.

### 🏫 Clubs Structure

#### 1) SITAICS Club (Developers Domain)

- Developers Student Club
- The Cyber Alliance (TCA)
- AI Forum
- Speak to Lead!!
- Mobile Application Developer Club
- Cyber Forensics Club
- Drone Club
- Outdoor Activities Club

#### 2) RRU Core Club (Cultural Domain)

- Qalavant Club
- Pixelverse Cinematography Club
- Dhrupad Club
- Natanam Club
- Pakwaan Cooking Club
- Eventique Club
- Aakriti Art & Craft Club
- IncuBeta Club

---

## 👥 User Roles

1. User (Student)
2. Admin (One per club)
3. Super Admin (University level)

---

## 🔐 Authentication (JWT)

- Email/password login system
- JWT token generation and verification
- Role-based access control (user, admin, superadmin)
- Secure password hashing using bcryptjs
- Store users in MongoDB

---

## 🧩 Backend (Node.js + Express)

### Features:

- JWT Authentication (register/login)
- REST API with proper folder structure
- CRUD APIs for:
  - Users
  - Clubs
  - Events
  - Memberships
  - Announcements
  - Registrations

### API Structure:

- /routes
- /controllers
- /models
- /middlewares
- /config

### Example APIs:

- POST /api/auth/register
- POST /api/auth/login
- GET /api/clubs
- POST /api/clubs (superadmin only)
- POST /api/events (admin only)
- POST /api/join-club
- GET /api/my-clubs
- DELETE /api/events/:id

### Requirements:

- Mongoose models
- Middleware for authentication & role authorization
- Environment variables using dotenv
- Clean MVC architecture

---

## 🗄️ Database (MongoDB Schema Design)

Collections:

- users
  - \_id
  - name
  - email
  - password
  - role

- clubs
  - \_id
  - name
  - category

- memberships
  - \_id
  - user_id
  - club_id

- events
  - \_id
  - club_id
  - title
  - description
  - date

- registrations
  - \_id
  - user_id
  - event_id

- announcements
  - \_id
  - club_id
  - message

---

## ⚙️ Database Configuration

Use `.env` file:

MONGO_URI=mongodb://localhost:27017/club_management
JWT_SECRET=your_secret_key

---

## 🎨 Frontend (React + shadcn/ui)

### Pages:

- Landing Page (list all clubs)
- Login / Signup
- Dashboard (role-based)

### User Dashboard:

- View clubs
- Join clubs
- View events
- Register for events

### Admin Dashboard:

- Create/edit events
- Edit members
- Manage club and announcements

### Super Admin Dashboard:

- Create clubs
- Assign admins
- View analytics

---

## 🧱 UI Requirements:

- Use shadcn/ui components (Card, Button, Dialog, Table)
- Responsive design
- Sidebar navigation
- Dark mode optional

---

## ⚙️ Additional Features:

- Event registration system
- Notifications (basic)
- Search & filter clubs/events

---

## 📦 Deliverables:

1. Backend folder structure (Node.js + Express)
2. MongoDB connection setup (Mongoose)
3. JWT authentication system
4. Frontend React project structure
5. API integration in frontend
6. Step-by-step setup instructions

---

## 🚀 Bonus (if possible):

- Aggregation pipelines (analytics)
- Charts dashboard
- Role-based route protection
- Smooth UI animations

---

## 🔁 Development Order

Generate complete code step by step starting from:

1. Backend setup (Node.js + Express + MongoDB)
2. Mongoose models
3. Authentication system (JWT)
4. API development
5. Frontend setup
6. Integration

Ensure code is clean, modular, scalable, and production-ready.
