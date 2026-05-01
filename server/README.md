# Team Task Manager Backend

## Setup

1. Copy env

- `cp .env.example .env` (on Windows: copy the file manually)
- Set `JWT_SECRET`

2. Install

- `npm i`

3. Prisma

- `npx prisma generate`
- `npx prisma migrate dev --name init`

4. Run

- `npm run dev`

## Auth

Use header:

- `Authorization: Bearer <token>`

## Routes

### Auth

- `POST /auth/signup`
  - body: `{ "name": "...", "email": "...", "password": "......" }`
- `POST /auth/login`
  - body: `{ "email": "...", "password": "......" }`

### Users

- `GET /users/me`
- `GET /users` (list)

### Tasks

- `POST /tasks`
  - Admin: can set `assignedToId` to any user (or omit)
  - Member: can only assign to self (server forces `assignedToId = me`)
  - body: `{ "title": "...", "description": "...", "assignedToId": "...", "dueDate": "2026-04-30T10:00:00.000Z" }`

- `GET /tasks`
  - query optional: `status`, `assignedToId`, `createdById`
  - Member: only sees tasks they created or are assigned to

- `GET /tasks/:id`

- `PATCH /tasks/:id`

- `PATCH /tasks/:id/status`
  - body: `{ "status": "TODO|IN_PROGRESS|DONE|BLOCKED" }`

- `GET /tasks/:id/status-track`
  - returns status change logs

### Admin

- `PATCH /admin/users/:id/role` (Admin only)
  - body: `{ "role": "ADMIN|MEMBER" }`

- `PATCH /admin/users/:id/status` (Admin only)
  - body: `{ "status": "ACTIVE|INACTIVE" }`
