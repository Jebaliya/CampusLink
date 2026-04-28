You are working on an existing MERN stack project (React + Express + MongoDB).

Make the following UI and feature updates WITHOUT breaking existing functionality.

---

1. MODIFY JOIN CLUB FUNCTIONALITY

---

CURRENT:

- Clicking "Join" opens a modal with "Message for Admin"

CHANGE TO:

- Remove message input field completely
- Replace with a checkbox:
  [ ] I confirm that I want to join this club

- Add validation:
  - User cannot click "Confirm Join" unless checkbox is checked

UI REQUIREMENTS:

- Clean modern checkbox design (Tailwind)
- Button disabled state until checked
- Modal title:
  "Join Developers Student Club"

---

2. ADD NOTIFICATION BELL (USER SIDE)

---

FEATURE:

- Add notification bell icon near "Join" button (or top navbar preferred)

FUNCTIONALITY:

- Show badge count (unread notifications)
- On click → dropdown panel opens
- Show list of notifications:
  - Title
  - Club name
  - Time
  - Short message preview

BACKEND REQUIREMENTS:

- Create Notification schema:
  - userId
  - clubId
  - title
  - message
  - isRead (boolean)
  - createdAt

API:

- GET /api/notifications
- PATCH /api/notifications/:id/read

---

3. CLUB-WISE ANNOUNCEMENTS (ADMIN)

---

ADMIN SIDE:

UPDATE ANNOUNCEMENT CREATION:

- Add dropdown:
  "Select Club"

FIELDS:

- title
- description
- clubId (required)

BACKEND:

- Modify Announcement schema:
  - title
  - content
  - clubId
  - createdBy

---

4. AUTO NOTIFICATION ON ANNOUNCEMENT

---

WHEN ADMIN CREATES ANNOUNCEMENT:

- Automatically create notifications for ALL members of that club

LOGIC:

- Find members of selected club
- Create notification for each user

Notification content:
Title: "New Announcement"
Message: Announcement title

---

5. SHOW ANNOUNCEMENTS AS NOTIFICATIONS (USER SIDE)

---

- Notifications should include:
  - Club name
  - Announcement title
  - Timestamp

- Clicking notification:
  → Opens announcement detail page or modal

---

6. UI IMPROVEMENTS

---

- Notification bell:
  - Rounded icon
  - Red badge counter
  - Smooth dropdown animation

- Keep design consistent with existing Tailwind theme

---

## IMPORTANT RULES

- Do NOT break existing API structure
- Do NOT remove existing features
- Keep code modular
- Follow current folder structure
- Use reusable components

---

## OUTPUT FORMAT

Provide:

1. Backend changes (models, controllers, routes)
2. Frontend changes (components, UI)
3. Any new files clearly mentioned
