# Exercise 05 — MERN Loan Request Workflow

A standalone MERN implementation of the T.I.M.E. Exercise 05 specification.

## Features
- USER and ADMIN authentication with an HttpOnly JWT cookie.
- Loan request lifecycle: DRAFT → PENDING → APPROVED / REJECTED / CANCELLED.
- Draft-only edit, submit and soft-discard.
- Pending-only cancel and admin decision.
- Private drafts, ownership checks, exact status guards and 409 stale-state responses.
- React screens for authentication, dashboard, request list, create and detail.
- Re-fetch after every mutation.

## Run locally
1. Create `server/.env` using `server/.env.example`.
2. In `server/`: `npm install`, then `npm start`.
3. In another terminal, in `client/`: `npm install`, then `npm run dev`.
4. Open http://localhost:5173.

Create the one ADMIN account with `cd server && npm run create-admin`.
After successfully creating the admin, remove `ADMIN_PASSWORD` from `.env`.

## Important
- Never commit `.env`, credentials, database URLs or JWT secrets.
- Configure MongoDB Atlas before starting the server.
- Run `npm audit` in both folders and review current advisories.
- Deployment settings are documented in the trainer PDF. Set your own Render URL in
  `client/vercel.json` before deploying the frontend.
- This ZIP contains the Exercise 05 folder only; extract it inside your existing MERN-FSD repo.
