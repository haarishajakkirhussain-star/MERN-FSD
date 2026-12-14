# Exercise 03 – User and Request Models (Bank Loan Requests)

Built by extending the Exercise 02 JWT/cookie authentication project. Exercise 01 and Exercise 02 folders remain unchanged.

## Setup
1. Copy `.env.example` to `.env` and set a new strong `JWT_SECRET` and your MongoDB URI.
2. In this folder run `npm install`.
3. Run `node scripts/createAdmin.js` once to create the ADMIN in the new database.
4. Remove `ADMIN_PASSWORD` from `.env` after creating the admin.
5. Start with `npm run dev` (or `npm start`).

The server runs on port 5000 by default. `GET /health` is public.

## API
- Existing auth: `/api/auth/register`, `/login`, `/logout`, `/me`
- USER: `POST /api/requests`, `GET /api/requests/my`, `GET /api/requests/:id`, `PATCH /api/requests/:id`, `PATCH /api/requests/:id/cancel`
- ADMIN: `GET /api/requests`, `PATCH /api/requests/:id/status`
- ADMIN users: `GET /api/users`, `GET /api/users/:id`, `GET /api/users/:id/requests`, `DELETE /api/users/:id`

Requests cannot be deleted directly. Owners cancel pending requests. A request can be edited, cancelled or decided only while PENDING.

## Notes
- The request owner and reviewer are assigned from the authenticated cookie user, never trusted from request bodies.
- `user` and `reviewedBy` reference the User collection. Populate responses expose only safe user fields.
- Do not commit `.env` or `node_modules`.
