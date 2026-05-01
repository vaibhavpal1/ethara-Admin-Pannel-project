# UI Handoff – Team Task Manager Backend (Express + Prisma SQLite)

This document is for building the UI (Stitch) against the backend APIs.

## Base URL

- Local: `http://localhost:8080`

## Auth (JWT)

After login/signup you receive a `token`.

Send it on every protected request:

- Header: `Authorization: Bearer <token>`

### User object (returned in auth + some endpoints)

```json
{
  "id": "cuid...",
  "name": "Alice",
  "email": "alice@mail.com",
  "role": "ADMIN" | "MEMBER",
  "status": "ACTIVE" | "INACTIVE"
}
```

## Role rules (RBAC)

### Admin

- Can view all users and all tasks.
- Can assign tasks to any user.
- Can change any user’s `role` and `status`.

### Member

- Can only see tasks where:
  - they are the creator OR
  - they are assigned.
- **Create task is access-based**:
  - Member cannot assign to someone else.
  - If member sends `assignedToId`, backend will reject if it’s not their own ID.
  - If member omits `assignedToId`, backend will automatically assign the task to themselves.

## Common responses

### Validation error

- Status: `400`
- Shape:

```json
{
  "message": "Validation error",
  "details": {
    "fieldErrors": {
      "title": ["..."]
    }
  }
}
```

### Unauthorized

- Status: `401`

```json
{ "message": "Unauthorized" }
```

### Forbidden

- Status: `403`

```json
{ "message": "Forbidden" }
```

## Endpoints

### Health

#### `GET /health`

Response:

```json
{ "ok": true }
```

---

## Authentication

### `POST /auth/signup`

Body:

```json
{ "name": "Alice", "email": "alice@mail.com", "password": "secret123" }
```

Success `201`:

```json
{ "user": { "id": "...", "name": "...", "email": "...", "role": "MEMBER", "status": "ACTIVE", "createdAt": "..." }, "token": "..." }
```

Notes:

- New users default to `role=MEMBER` and `status=ACTIVE`.

### `POST /auth/login`

Body:

```json
{ "email": "alice@mail.com", "password": "secret123" }
```

Success `200`:

```json
{ "user": { "id": "...", "name": "...", "email": "...", "role": "...", "status": "..." }, "token": "..." }
```

If user is inactive:

- Status: `403`
- Body: `{ "message": "User is inactive" }`

---

## Users

### `GET /users/me` (protected)

Success `200`:

```json
{ "user": { "id": "...", "email": "...", "name": "...", "role": "...", "status": "..." } }
```

### `GET /users` (protected)

Success `200`:

```json
{
  "users": [
    { "id": "...", "name": "...", "email": "...", "role": "...", "status": "...", "createdAt": "..." }
  ]
}
```

UI usage:

- Use this to populate “Assignee dropdown” for Admin.

---

## Tasks

### Task object (typical shape)

```json
{
  "id": "...",
  "title": "Design UI",
  "description": "...",
  "status": "TODO" | "IN_PROGRESS" | "DONE" | "BLOCKED",
  "dueDate": "2026-04-30T10:00:00.000Z",
  "createdAt": "...",
  "updatedAt": "...",
  "createdById": "...",
  "assignedToId": "...",
  "createdBy": { "id": "...", "name": "...", "email": "..." },
  "assignedTo": { "id": "...", "name": "...", "email": "..." }
}
```

### `POST /tasks` (protected)

Body:

```json
{
  "title": "Implement auth",
  "description": "JWT + RBAC",
  "assignedToId": "cuid-of-user", 
  "dueDate": "2026-04-30T10:00:00.000Z"
}
```

Rules:

- Admin: can set `assignedToId` to any active user (or omit/null).
- Member: must assign to self. If they try to assign to someone else:

Response `403`:

```json
{ "message": "Members can only assign tasks to themselves" }
```

Success `201`:

```json
{ "task": { "id": "...", "title": "...", "status": "TODO", "createdBy": {"...": "..."}, "assignedTo": {"...": "..."} } }
```

### `GET /tasks` (protected)

Query params (optional):

- `status=TODO|IN_PROGRESS|DONE|BLOCKED`
- `assignedToId=<userId>`
- `createdById=<userId>`

Notes:

- Admin sees all tasks.
- Member only sees their own/assigned tasks.

Success `200`:

```json
{ "tasks": [ { "id": "..." } ] }
```

### `GET /tasks/:id` (protected)

- Admin: any task
- Member: only own/assigned

Success `200`:

```json
{ "task": { "id": "..." } }
```

### `PATCH /tasks/:id` (protected)

Body (all optional):

```json
{
  "title": "New title",
  "description": "New description",
  "assignedToId": "cuid-of-user",
  "dueDate": "2026-05-01T10:00:00.000Z"
}
```

Rules:

- Same assignment rule as create:
  - Admin can assign to anyone
  - Member can only assign to self

Success `200`:

```json
{ "task": { "id": "..." } }
```

### `PATCH /tasks/:id/status` (protected)

Body:

```json
{ "status": "IN_PROGRESS" }
```

Success `200`:

```json
{ "task": { "id": "...", "status": "IN_PROGRESS" } }
```

Backend behavior:

- Creates a status-log entry every time status changes.

### `GET /tasks/:id/status-track` (protected)

Success `200`:

```json
{
  "logs": [
    {
      "id": "...",
      "taskId": "...",
      "fromStatus": "TODO",
      "toStatus": "IN_PROGRESS",
      "changedById": "...",
      "changedAt": "...",
      "changedBy": { "id": "...", "name": "...", "email": "..." }
    }
  ]
}
```

---

## Admin-only

### `PATCH /admin/users/:id/role` (protected, Admin only)

Body:

```json
{ "role": "ADMIN" }
```

Success `200`:

```json
{ "user": { "id": "...", "role": "ADMIN" } }
```

### `PATCH /admin/users/:id/status` (protected, Admin only)

Body:

```json
{ "status": "INACTIVE" }
```

Success `200`:

```json
{ "user": { "id": "...", "status": "INACTIVE" } }
```

---

## UI screens (suggested mapping)

- Login / Signup
- Dashboard
  - Task list table (filters: status, mine/assigned)
  - Create task modal
- Task details page
  - Status change dropdown
  - Status history timeline (`/status-track`)
- Admin panel (only if role=ADMIN)
  - User list
  - Change role
  - Activate/Deactivate user
