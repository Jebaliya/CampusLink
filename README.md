# University Club Management Platform

A university club management platform built with a React frontend and an Express/MongoDB backend.

## Overview

This project includes:

- `backend/` — Express API with MongoDB, JWT authentication, role-based access control, club membership workflows, event registration, and announcements.
- `frontend/` — Vite + React + Tailwind CSS client app with login/signup, dashboard views, and protected routes.

## Key Features

- User authentication with JWT
- Admin role for managing clubs, events, announcements, and users
- Club browsing and membership join requests
- Membership roles and club-specific permissions
- Event registration and cancellation
- Announcement posting and club feed access

## Project Structure

- `backend/`
  - `controllers/` — request handlers
  - `models/` — Mongoose schemas
  - `routes/` — API endpoints
  - `middlewares/` — auth and error handling
  - `config/` — database connection
  - `seeds/` — fake data seeding script
- `frontend/`
  - `src/` — React application source
  - `src/api/api.js` — Axios instance with auth token support
  - `src/context/AuthContext.jsx` — auth state and token management
  - `src/pages/` — app pages and dashboard views
  - `src/components/` — reusable UI components

## Backend Setup

1. Open a terminal in `backend/`
2. Run `npm install`
3. Create a `.env` file with:

```env
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<your JWT secret>
PORT=5000
```

4. Start the server:

```bash
npm run dev
```

5. The API runs by default on `http://localhost:5000`

## Frontend Setup

1. Open a terminal in `frontend/`
2. Run `npm install`
3. Start the development server:

```bash
npm run dev
```

4. Open the app in your browser at `http://localhost:5173`

## API Endpoints

### Authentication

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive JWT token
- `GET /api/auth/profile` — get logged-in user profile

### Users

- `GET /api/users` — list all users (admin only)

### Clubs

- `GET /api/clubs` — list all clubs
- `GET /api/clubs/my-clubs` — get clubs for current user
- `GET /api/clubs/:id` — get a club by ID
- `POST /api/clubs` — create a club (admin only)
- `PUT /api/clubs/:id` — update a club (admin only)
- `DELETE /api/clubs/:id` — delete a club (admin only)

### Events

- `GET /api/events` — list all events
- `GET /api/events/:id` — get event details
- `POST /api/events` — create an event (admin only)
- `PUT /api/events/:id` — update an event (admin only)
- `DELETE /api/events/:id` — delete an event (admin only)

### Memberships

- `POST /api/memberships/join` — request to join a club
- `DELETE /api/memberships/leave/:clubId` — leave a club
- `GET /api/memberships/clubs` — get current user club memberships
- `GET /api/memberships/club/:clubId` — get members for a club (admin only)
- `GET /api/memberships/requests/:clubId` — get join requests for a club (admin only)
- `GET /api/memberships/admin-requests` — get all admin join requests (admin only)
- `POST /api/memberships/requests/:requestId/approve` — approve join request (admin only)
- `POST /api/memberships/requests/:requestId/decline` — decline join request (admin only)
- `PATCH /api/memberships/:membershipId/role` — update a membership role

### Registrations

- `POST /api/registrations` — register for an event
- `GET /api/registrations/my` — get event registrations for current user
- `DELETE /api/registrations/cancel/:eventId` — cancel event registration

### Announcements

- `GET /api/announcements/club/:clubId` — get announcements for a club
- `POST /api/announcements` — create announcement (admin only)
- `DELETE /api/announcements/:id` — delete announcement (admin only)

## Environment Configuration

- `backend/.env` controls the API server configuration.
- `frontend` optionally supports `VITE_API_URL` for a custom backend base URL. If unset, it defaults to `http://localhost:5000/api`.

## Notes

- The frontend stores JWT and user data in `localStorage`.
- Protected routes require the `Authorization: Bearer <token>` header.
- The app supports a global `admin` role plus club-specific membership roles such as `President`, `Vice President`, and `Member`.
- Use the backend `seed` script to populate starter data if needed:

```bash
cd backend
npm run seed
```
