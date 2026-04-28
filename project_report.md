# University Club Management Platform - Project Report

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [System Architecture](#3-system-architecture)
4. [Database Design](#4-database-design)
5. [API Documentation](#5-api-documentation)
6. [Key Features](#6-key-features)
7. [User Roles & Permissions](#7-user-roles--permissions)
8. [Frontend Components](#8-frontend-components)
9. [Data Flow Diagrams](#9-data-flow-diagrams)
10. [Use Cases](#10-use-cases)
11. [Security Implementation](#11-security-implementation)
12. [Setup & Installation](#12-setup--installation)
13. [Project Status](#13-project-status)
14. [Future Enhancements](#14-future-enhancements)

---

## 1. Project Overview

### Project Name

University Club Management Platform

### Project Type

Full-stack Web Application (MERN Stack)

### Core Functionality

A comprehensive platform for managing university clubs, enabling users to browse clubs, join memberships, register for events, and receive announcements. The system supports role-based access control with admin privileges for club and event management.

### Project Mission

To streamline university club management by providing a centralized platform for club administration, membership management, event coordination, and communication between club administrators and members.

### Target Users

- **Students**: Browse and join clubs, register for events, view announcements
- **Club Presidents/Vice Presidents**: Manage club members, post announcements, organize events
- **Club Members**: Participate in club activities, view notifications
- **System Administrators**: Manage all clubs, users, and platform settings

---

## 2. Technology Stack

### Frontend Technologies

| Technology    | Version | Purpose             |
| ------------- | ------- | ------------------- |
| React         | 18.x    | UI Framework        |
| Vite          | 5.x     | Build Tool          |
| Tailwind CSS  | 3.x     | Styling Framework   |
| React Router  | 6.x     | Client-side Routing |
| Axios         | 1.x     | HTTP Client         |
| Framer Motion | 11.x    | Animations          |
| Lucide React  | Latest  | Icon Library        |

### Backend Technologies

| Technology     | Version | Purpose               |
| -------------- | ------- | --------------------- |
| Node.js        | 20.x    | Runtime Environment   |
| Express.js     | 4.x     | Web Framework         |
| MongoDB        | 7.x     | Database              |
| Mongoose       | 8.x     | ODM                   |
| JSON Web Token | 9.x     | Authentication        |
| bcrypt         | 5.x     | Password Hashing      |
| cors           | 2.x     | Cross-Origin Support  |
| dotenv         | 16.x    | Environment Variables |

### Development Tools

| Tool            | Purpose         |
| --------------- | --------------- |
| VS Code         | Code Editor     |
| MongoDB Compass | Database GUI    |
| Postman         | API Testing     |
| Git             | Version Control |

---

## 3. System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph Client["Frontend (React + Vite)"]
        A[Pages] --> B[Components]
        B --> C[Context Providers]
        C --> D[API Layer]
    end

    subgraph Server["Backend (Express + Node)"]
        D --> E[Routes]
        E --> F[Controllers]
        F --> G[Middleware]
        G --> H[Models]
    end

    H --> I[(MongoDB)]

    style Client fill:#e1f5fe
    style Server fill:#e8f5e9
    style I fill:#fff3e0
```

### Application Flow

```mermaid
flowchart LR
    subgraph User["User Interface"]
        A[Browser] --> B[React App]
    end

    subgraph Frontend["Frontend Layer"]
        B --> C[Router]
        C --> D[Pages]
        D --> E[Components]
        E --> F[Context/State]
    end

    subgraph API["API Layer"]
        F --> G[Axios Instance]
        G --> H[REST API]
    end

    subgraph Backend["Backend Layer"]
        H --> I[Express Server]
        I --> J[Routes]
        J --> K[Controllers]
        K --> L[Services]
        L --> M[Models]
    end

    subgraph Database["Data Layer"]
        M --> N[MongoDB]
    end

    style User fill:#e3f2fd
    style Frontend fill:#e8f5e9
    style API fill:#fff3e0
    style Backend fill:#fce4ec
    style Database fill:#f3e5f5
```

### Component Architecture

```mermaid
graph TB
    subgraph Auth["Authentication Module"]
        A[Login Page] --> B[AuthContext]
        B --> C[JWT Token]
        C --> D[Auth Middleware]
    end

    subgraph Club["Club Management"]
        E[Club Card] --> F[ClubController]
        F --> G[Club Model]
    end

    subgraph Member["Membership Module"]
        H[Join Button] --> I[MembershipController]
        I --> J[Membership Model]
    end

    subgraph Event["Event Module"]
        K[Event Card] --> L[EventController]
        L --> M[Event Model]
    end

    subgraph Notif["Notification Module"]
        N[Notification Bell] --> O[NotificationController]
        O --> P[Notification Model]
    end
```

---

## 3. Key Features

### Authentication & Authorization

```mermaid
stateDiagram-v2
    [*] --> Guest
    Guest --> Login: Click Login
    Guest --> Register: Click Register
    Login --> Authenticated: Valid Credentials
    Register --> Authenticated: Successful Registration
    Authenticated --> Guest: Logout
    Authenticated --> Admin: Check admin role
    Admin --> [*]: Access Admin Dashboard
```

- JWT-based user authentication
- Role-based access control (Admin, President, Vice President, Member)
- Protected routes with token validation
- User registration and login functionality

### Club Management

- Browse all available clubs
- Create, update, and delete clubs (Admin)
- View club details and members
- Join/leave club functionality

### Membership System

```mermaid
flowchart TD
    A[User clicks Join] --> B{Already Member?}
    B -->|Yes| C[Show error]
    B -->|No| D[Create Join Request]
    D --> E[Club Admin reviews]
    E --> F{Approve?}
    F -->|Yes| G[Create Membership]
    F -->|No| H[Update Request Status]
    G --> I[Notify User]
    H --> I
```

- Request to join clubs
- Approve/decline join requests (Club admins)
- Club-specific roles (President, Vice President, Member)
- Membership tracking and management

### Event Management

- Create, update, and delete events (Admin)
- Event registration for users
- Cancel event registrations
- View registered events

### Announcements

- Post announcements to clubs
- View club-specific announcements
- Delete announcements (Admin)

### Notifications

- Join request notifications
- Event registration notifications
- Announcement notifications

---

## 4. User Roles & Permissions

### Role Hierarchy

```mermaid
graph TD
    A[System Admin] --> B[Club President]
    B --> C[Club Vice President]
    C --> D[Club Member]
    D --> E[Registered User]

    style A fill:#ffcdd2
    style B fill:#fff9c4
    style C fill:#c8e6c9
    style D fill:#bbdefb
    style E fill:#e1bee7
```

### Permission Matrix

| Feature                  | Admin | President | Vice President | Member | User |
| ------------------------ | :---: | :-------: | :------------: | :----: | :--: |
| **User Management**      |       |           |                |        |      |
| View all users           |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |
| **Club Management**      |       |           |                |        |      |
| Create club              |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |
| Update any club          |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |
| Delete any club          |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |
| Update own club          |   ✓   |     ✓     |       ✓        |   ✗    |  ✗   |
| **Membership**           |       |           |                |        |      |
| View all join requests   |   ✓   |     ✓     |       ✓        |   ✗    |  ✗   |
| Approve/decline requests |   ✓   |     ✓     |       ✓        |   ✗    |  ✗   |
| Update member roles      |   ✓   |     ✓     |       ✓        |   ✗    |  ✗   |
| **Events**               |       |           |                |        |      |
| Create event             |   ✓   |     ✓     |       ✓        |   ✗    |  ✗   |
| Update any event         |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |
| Delete any event         |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |
| **Announcements**        |       |           |                |        |      |
| Create announcement      |   ✓   |     ✓     |       ✓        |   ✗    |  ✗   |
| Delete any announcement  |   ✓   |     ✗     |       ✗        |   ✗    |  ✗   |

---

## 5. Frontend Components

### Page Structure

```mermaid
graph TB
    subgraph Pages
        A[LandingPage] --> B[LoginPage]
        A --> C[SignupPage]
        B --> D[Dashboard]
        C --> D
        D --> E[AdminDashboard]
    end

    subgraph Components
        F[Navbar] --> D
        G[ClubCard] --> D
        H[NotificationBell] --> D
        I[ClubNotificationBell] --> D
        J[NotificationDropdown] --> D
    end

    subgraph UI Components
        K[Button] --> F
        L[Card] --> G
        M[Tabs] --> F
        N[Switch] --> D
        O[ActivitiesCard] --> D
        P[ProfileCard] --> D
    end
```

### Component Hierarchy

```
App
├── Navbar
│   ├── NotificationBell
│   │   └── NotificationDropdown
│   │       └── ClubNotificationBell
│   └── UserProfile
├── Pages
│   ├── LandingPage
│   │   └── OnboardingScreen
│   ├── LoginPage
│   ├── SignupPage
│   ├── Dashboard
│   │   ├── ClubCard
│   │   ├── ClubNotificationBell
│   │   ├── ActivitiesCard
│   │   └── ProfileCard
│   └── AdminDashboard
└── Context
    └── AuthContext
```

### Component Details

| Component            | File                       | Description                                      |
| -------------------- | -------------------------- | ------------------------------------------------ |
| Navbar               | `Navbar.jsx`               | Main navigation with user info and notifications |
| ClubCard             | `ClubCard.jsx`             | Displays club information with join button       |
| NotificationBell     | `NotificationBell.jsx`     | Global notification indicator                    |
| ClubNotificationBell | `ClubNotificationBell.jsx` | Club-specific notification modal                 |
| NotificationDropdown | `NotificationDropdown.jsx` | Dropdown list of notifications                   |
| Button               | `button.tsx`               | Reusable button component                        |
| Card                 | `card.tsx`                 | Reusable card component                          |
| Tabs                 | `tabs.tsx`                 | Tab navigation component                         |
| Switch               | `switch.tsx`               | Toggle switch component                          |
| ActivitiesCard       | `activities-card.tsx`      | Activity display card                            |
| ProfileCard          | `profile-card.tsx`         | User profile display                             |
| OnboardingScreen     | `onboarding-screen.tsx`    | Welcome/intro screen                             |
| Sonner               | `sonner.tsx`               | Toast notification component                     |

---

## 6. Data Flow Diagrams

### User Registration Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as AuthContext
    participant B as Backend
    participant DB as MongoDB

    U->>F: Fill registration form
    F->>B: POST /api/auth/register
    B->>DB: Check if email exists
    DB-->>B: Email check result
    B->>B: Hash password with bcrypt
    B->>DB: Create new user
    DB-->>B: User created
    B-->>F: Return user + JWT token
    F->>A: Store user data
    A->>U: Update auth state
```

### Club Join Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant DB as MongoDB

    U->>F: Click Join Button
    F->>B: POST /api/memberships/join
    B->>DB: Check existing membership
    DB-->>B: No existing membership
    B->>DB: Create join request
    DB-->>B: Request created
    B->>DB: Create notification for club admin
    DB-->>B: Notification created
    B-->>F: Return request details
    F->>U: Show success message
```

### Event Registration Flow

```mermaid
flowchart TD
    A[User views event] --> B{Click Register}
    B --> C{Already registered?}
    C -->|Yes| D[Show error message]
    C -->|No| E[Send registration request]
    E --> F{Admin approves?}
    F -->|Yes| G[Create registration]
    F -->|No| H[Show error]
    G --> I[Notify user]
    H --> I
```

---

## 7. Use Cases

### Use Case 1: User Registration

| UC-01             | User Registration                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Actor**         | Guest User                                                                                                                                                                         |
| **Precondition**  | User is not logged in                                                                                                                                                              |
| **Flow**          | 1. User visits landing page<br>2. Clicks "Sign Up"<br>3. Fills name, email, password<br>4. Submits form<br>5. System validates input<br>6. Creates user account<br>7. Logs user in |
| **Postcondition** | User is authenticated and redirected to dashboard                                                                                                                                  |

### Use Case 2: Join Club

| UC-02             | Join Club                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Actor**         | Authenticated User                                                                                                                         |
| **Precondition**  | User is logged in, not a member of club                                                                                                    |
| **Flow**          | 1. User browses clubs<br>2. Selects club to join<br>3. Clicks "Join" button<br>4. System creates join request<br>5. Club admin is notified |
| **Postcondition** | Join request is pending approval                                                                                                           |

### Use Case 3: Approve Join Request

| UC-03             | Approve Join Request                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Actor**         | Club President/Vice President                                                                                                         |
| **Precondition**  | User is club admin                                                                                                                    |
| **Flow**          | 1. Admin views join requests<br>2. Reviews user details<br>3. Clicks "Approve"<br>4. System creates membership<br>5. User is notified |
| **Postcondition** | User is added as club member                                                                                                          |

### Use Case 4: Create Event

| UC-04             | Create Event                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Actor**         | Club Admin                                                                                                                                       |
| **Precondition**  | User is club president/vice president                                                                                                            |
| **Flow**          | 1. Admin navigates to events<br>2. Clicks "Create Event"<br>3. Fills event details<br>4. Submits form<br>5. System validates<br>6. Creates event |
| **Postcondition** | Event is published and visible to all users                                                                                                      |

### Use Case 5: Post Announcement

| UC-05             | Post Announcement                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Actor**         | Club Admin                                                                                                                                                         |
| **Precondition**  | User is club admin                                                                                                                                                 |
| **Flow**          | 1. Admin opens club page<br>2. Clicks "New Announcement"<br>3. Writes title and content<br>4. Submits<br>5. System creates announcement<br>6. Members are notified |
| **Postcondition** | Announcement is visible to club members                                                                                                                            |

---

## 8. Security Implementation

### Authentication Flow

```mermaid
flowchart TD
    A[User Login] --> B[Send credentials]
    B --> C[Validate email/password]
    C --> D{Valid?}
    D -->|No| E[Return error]
    D -->|Yes| F[Generate JWT]
    F --> G[Store token]
    G --> H[Redirect to dashboard]

    I[Protected Request] --> J[Send JWT]
    J --> K[Validate token]
    K --> L{Valid?}
    L -->|No| M[401 Unauthorized]
    L -->|Yes| N[Process request]
```

### Security Measures

| Measure                   | Implementation             |
| ------------------------- | -------------------------- |
| **Password Hashing**      | bcrypt with 10 salt rounds |
| **Token Generation**      | JWT with HS256 algorithm   |
| **Token Expiry**          | 7 days (configurable)      |
| **Route Protection**      | authMiddleware.js          |
| **Role Verification**     | roleMiddleware.js          |
| **Input Validation**      | Mongoose schemas           |
| **CORS Configuration**    | Allowed origins in config  |
| **Environment Variables** | .env for sensitive data    |

### Middleware Stack

```mermaid
graph LR
    A[Request] --> B[Cors Middleware]
    B --> C[Auth Middleware]
    C --> D[Role Middleware]
    D --> E[Controller]
    E --> F[Response]

    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style D fill:#e8f5e9
    style E fill:#fce4ec
    style F fill:#e1f5fe
```

---

## 4. API Endpoints Summary

### Authentication Endpoints

| Method | Endpoint             | Description       | Access    |
| ------ | -------------------- | ----------------- | --------- |
| POST   | `/api/auth/register` | Register new user | Public    |
| POST   | `/api/auth/login`    | Login user        | Public    |
| GET    | `/api/auth/profile`  | Get user profile  | Protected |

### User Endpoints

| Method | Endpoint     | Description    | Access |
| ------ | ------------ | -------------- | ------ |
| GET    | `/api/users` | List all users | Admin  |

### Club Endpoints

| Method | Endpoint              | Description      | Access    |
| ------ | --------------------- | ---------------- | --------- |
| GET    | `/api/clubs`          | List all clubs   | Public    |
| GET    | `/api/clubs/my-clubs` | User's clubs     | Protected |
| GET    | `/api/clubs/:id`      | Get club details | Public    |
| POST   | `/api/clubs`          | Create club      | Admin     |
| PUT    | `/api/clubs/:id`      | Update club      | Admin     |
| DELETE | `/api/clubs/:id`      | Delete club      | Admin     |

### Event Endpoints

| Method | Endpoint          | Description       | Access |
| ------ | ----------------- | ----------------- | ------ |
| GET    | `/api/events`     | List all events   | Public |
| GET    | `/api/events/:id` | Get event details | Public |
| POST   | `/api/events`     | Create event      | Admin  |
| PUT    | `/api/events/:id` | Update event      | Admin  |
| DELETE | `/api/events/:id` | Delete event      | Admin  |

### Membership Endpoints

| Method | Endpoint                                       | Description        | Access     |
| ------ | ---------------------------------------------- | ------------------ | ---------- |
| POST   | `/api/memberships/join`                        | Request to join    | Protected  |
| DELETE | `/api/memberships/leave/:clubId`               | Leave club         | Protected  |
| GET    | `/api/memberships/clubs`                       | User's memberships | Protected  |
| GET    | `/api/memberships/club/:clubId`                | Club members       | Admin      |
| GET    | `/api/memberships/requests/:clubId`            | Join requests      | Club Admin |
| POST   | `/api/memberships/requests/:requestId/approve` | Approve request    | Club Admin |
| POST   | `/api/memberships/requests/:requestId/decline` | Decline request    | Club Admin |

### Registration Endpoints

| Method | Endpoint                             | Description         | Access    |
| ------ | ------------------------------------ | ------------------- | --------- |
| POST   | `/api/registrations`                 | Register for event  | Protected |
| GET    | `/api/registrations/my`              | My registrations    | Protected |
| DELETE | `/api/registrations/cancel/:eventId` | Cancel registration | Protected |

### Announcement Endpoints

| Method | Endpoint                          | Description         | Access    |
| ------ | --------------------------------- | ------------------- | --------- |
| GET    | `/api/announcements/club/:clubId` | Club announcements  | Protected |
| POST   | `/api/announcements`              | Create announcement | Admin     |
| DELETE | `/api/announcements/:id`          | Delete announcement | Admin     |

---

## 5. Database Models

### User Model

- `name`: String
- `email`: String (unique)
- `password`: String (hashed)
- `role`: String (default: 'user')
- `createdAt`: Date

### Club Model

- `name`: String
- `description`: String
- `category`: String
- `image`: String
- `createdBy`: ObjectId (User)
- `createdAt`: Date

### Event Model

- `title`: String
- `description`: String
- `date`: Date
- `location`: String
- `organizer`: ObjectId (Club)
- `createdAt`: Date

### Membership Model

- `user`: ObjectId (User)
- `club`: ObjectId (Club)
- `role`: String (President, Vice President, Member)
- `joinedAt`: Date

### JoinRequest Model

- `user`: ObjectId (User)
- `club`: ObjectId (Club)
- `status`: String (pending, approved, declined)
- `requestedAt`: Date

### Registration Model

- `user`: ObjectId (User)
- `event`: ObjectId (Event)
- `registeredAt`: Date

### Announcement Model

- `club`: ObjectId (Club)
- `title`: String
- `content`: String
- `createdBy`: ObjectId (User)
- `createdAt`: Date

### Notification Model

- `user`: ObjectId (User)
- `type`: String
- `message`: String
- `read`: Boolean
- `createdAt`: Date

---

## 6. Environment Configuration

### Backend Environment Variables

```
MONGO_URI=<MongoDB connection string>
JWT_SECRET=<JWT secret key>
PORT=5000
```

### Frontend Environment Variables

```
VITE_API_URL=<Custom backend URL> (optional)
Default: http://localhost:5000/api
```

---

## 7. Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based route protection
- Token validation middleware
- Error handling middleware

---

## 8. Frontend Features

### Pages

- Landing Page
- Login Page
- Signup Page
- Dashboard (User & Admin views)
- Admin Dashboard

### Components

- Navbar
- Club Card
- Notification Bell
- Club Notification Bell
- Notification Dropdown

### UI Components

- Button
- Card
- Tabs
- Switch
- Activities Card
- Profile Card
- Onboarding Screen
- Sonner (toast notifications)

---

## 9. Setup & Installation

### Backend Setup

```bash
cd backend
npm install
# Create .env file with MONGO_URI, JWT_SECRET, PORT
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
# Access at http://localhost:5173
```

### Seed Data

```bash
cd backend
npm run seed
```

---

## 10. Project Status

- [x] User authentication
- [x] Club management
- [x] Membership system
- [x] Event management
- [x] Registration system
- [x] Announcements
- [x] Notifications
- [x] Admin dashboard
- [x] Role-based access control

---

## 11. Future Enhancements

- Real-time notifications using WebSocket
- Email notifications
- Club analytics dashboard
- Event calendar view
- Mobile responsive improvements
- File upload for club images
- Search and filter functionality
