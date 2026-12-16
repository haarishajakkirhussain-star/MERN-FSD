# Exercise 04 – Frontend Authentication Workflow

T.I.M.E MERN FSD | React, axios, Vercel

This is the frontend for the **T.I.M.E Loan Management System Exercise 3 backend**.
It is not connected to the Certification Approval Management System.

## IMPORTANT: Set your own Exercise 3 backend URL first

Open both:
- `vite.config.js`
- `vercel.json`

Replace `https://YOUR-BACKEND.onrender.com` with your own Exercise 3 Loan Management backend URL.
Use the URL only, without a trailing slash. Do not use another project's Render URL.

Before proceeding, open `https://YOUR-BACKEND.onrender.com/health` in a browser and confirm the backend responds.

## Install and run

```bash
npm install
npm audit
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
```

## GitHub

Place this folder inside the root of your existing `MERN-FSD` repository, beside Exercises 1–3.
Do not run `git init`. Do not modify Exercises 1–3.

From the `MERN-FSD` repository root:

```bash
git add 04-MERN-AUTH-FRONTEND-EXERCISE
git commit -m "feat: add frontend auth workflow"
git push
```

## Vercel

Import the existing `MERN-FSD` GitHub repository and configure:
- Root Directory: `04-MERN-AUTH-FRONTEND-EXERCISE`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: none

The API rewrite must remain above the SPA rewrite in `vercel.json`.

## Security and workflow

- The browser calls relative `/api/...` paths.
- Vercel proxies `/api/*` to your Exercise 3 Render backend.
- The HttpOnly token cookie is never read by React or stored in localStorage.
- Session restore calls `GET /api/auth/me`.
- The frontend contains Register, Login, Dashboard and Logout only. Loan requests belong to Exercise 5.
